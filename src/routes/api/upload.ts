import { createFileRoute } from "@tanstack/react-router";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";
import { resolveProfileId } from "@/lib/authz";

function UploadApiComponent() {
  return null;
}

export const Route = createFileRoute("/api/upload")({
  component: UploadApiComponent,
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const auth = await getAuth(request);
          const session = await auth.api.getSession({ headers: request.headers });

          if (!session?.user) {
            return new Response(JSON.stringify({ error: "Unauthorized" }), {
              status: 401,
              headers: { "Content-Type": "application/json" },
            });
          }

          if (!db) {
            return new Response(JSON.stringify({ error: "Database not configured" }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

           // Check if user is admin or organizer
           const profileResult = await db.execute(sql`
             SELECT upm.profile_id, ur.role
             FROM user_profile_map upm
             LEFT JOIN user_roles ur ON ur.user_id = upm.profile_id
             WHERE upm.user_id = ${session.user.id}
           `);

const isAdmin =
              profileResult.rows?.some(
                (r: Record<string, unknown>) => r["role"] === "admin",
              ) ?? false;
const isOrganizer =
              profileResult.rows?.some(
                (r: Record<string, unknown>) => r["role"] === "organizer" || r["role"] === "admin",
              ) ?? false;
            const isCustomer =
              profileResult.rows?.some(
                (r: Record<string, unknown>) => r["role"] === "customer",
              ) ?? false;

           if (!isAdmin && !isOrganizer && !isCustomer) {
             return new Response(JSON.stringify({ error: "Organizer or admin access required" }), {
               status: 403,
               headers: { "Content-Type": "application/json" },
             });
           }

           const profileId = await resolveProfileId(session.user.id);

           if (!profileId) {
             console.error("[Upload API] No profile mapping found for user:", session.user.id);
             return new Response(JSON.stringify({ error: "User profile not found. Please complete onboarding." }), {
               status: 403,
               headers: { "Content-Type": "application/json" },
             });
           }

          const contentType = request.headers.get("content-type");
          if (!contentType?.includes("multipart/form-data")) {
            return new Response(
              JSON.stringify({ error: "Content-Type must be multipart/form-data" }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          const formData = await request.formData();
          const file = formData.get("file") as File | null;

          if (!file) {
            return new Response(JSON.stringify({ error: "No file provided" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          // Validate file type
          const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
          if (!allowedTypes.includes(file.type)) {
            return new Response(
              JSON.stringify({ error: "Invalid file type. Allowed: JPEG, PNG, WebP, GIF" }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // Validate file size (max 5MB)
          const maxSize = 5 * 1024 * 1024;
          if (file.size > maxSize) {
            return new Response(
              JSON.stringify({ error: "File too large. Max size: 5MB" }),
              {
                status: 400,
                headers: { "Content-Type": "application/json" },
              },
            );
          }

          // Upload to Neon PostgreSQL
          const uploadResult = await uploadToDatabase(file, profileId);

          if (!uploadResult.success) {
            return new Response(JSON.stringify({ error: uploadResult.error }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          // Return a permanent application URL for the uploaded image
          return new Response(
            JSON.stringify({
              url: `/api/upload?id=${uploadResult.id}`,
              fileName: uploadResult.fileName,
              size: uploadResult.size,
              type: uploadResult.type,
            }),
            {
              status: 200,
              headers: { "Content-Type": "application/json" },
            },
          );
        } catch (error) {
          console.error("[Upload API] Error:", error);
          return new Response(JSON.stringify({ error: "Upload failed" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },

      GET: async ({ request, params }) => {
        try {
          const id = params.id as string || new URL(request.url).searchParams.get("id") as string;

          if (!db) {
            return new Response(JSON.stringify({ error: "Database not configured" }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          // Fetch the image from the uploads table
          const result = await db.execute(sql`
            SELECT data, content_type, file_name, size FROM uploads WHERE id = ${id}
          `);

          if (!result.rows[0]) {
            return new Response(JSON.stringify({ error: "Image not found" }), {
              status: 404,
              headers: { "Content-Type": "application/json" },
            });
          }

          const row = result.rows[0];
          const base64Data = row["data"] as string;
          const contentType = row["content_type"] as string;
          const fileName = row["file_name"] as string;

          // Decode base64 to binary
          const cleanBase64 = base64Data.replace(/^data:[^;]+;base64,/, "");
          const imageBuffer = Buffer.from(cleanBase64, "base64");

          // Set cache headers for 1 day
          const cacheControl = "public, max-age=86400, stale-while-revalidate=86400";

          return new Response(imageBuffer, {
            status: 200,
            headers: {
              "Content-Type": contentType,
              "Cache-Control": cacheControl,
              "Content-Disposition": `inline; filename="${fileName}"`,
              "X-Content-Type-Options": "nosniff",
            },
          });
        } catch (error) {
          console.error("[Image Serving] Error:", error);
          return new Response(JSON.stringify({ error: "Failed to serve image" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }
      },
    },
  },
});

interface UploadResult {
  success: boolean;
  id: string;
  fileName: string;
  type: string;
  size: number;
  error?: string;
}

async function uploadToDatabase(
  file: File,
  userId: string,
): Promise<UploadResult> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const dataUrl = `data:${file.type};base64,${base64}`;
    const fileName = `uploads/${userId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    if (!db) throw new Error("Database not available");

    // Store in the uploads table (ensure schema exists via migration)
    await db.execute(sql`
      INSERT INTO uploads (user_id, file_name, content_type, data, size)
      VALUES (${userId}, ${fileName}, ${file.type}, ${dataUrl}, ${file.size})
    `);

    // Get the inserted row's ID
    const result = await db.execute(sql`
      SELECT id FROM uploads WHERE user_id = ${userId} AND file_name = ${fileName} ORDER BY created_at DESC LIMIT 1
    `);

    const uploadedId = result.rows[0]?.id as string;

    if (!uploadedId) {
      throw new Error("Failed to retrieve uploaded image ID");
    }

    return {
      success: true,
      id: uploadedId,
      fileName: file.name,
      type: file.type,
      size: file.size,
    };
  } catch (error) {
    console.error("[Database Upload] Error:", error);
    return {
      success: false,
      id: "",
      fileName: "",
      type: "",
      size: 0,
      error: "Database upload failed",
    };
  }
}