import { createFileRoute } from "@tanstack/react-router";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { db } from "@/lib/db-http";
import { sql } from "drizzle-orm";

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
          const session = await auth.api.getSession({}, request);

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
            profileResult.rows?.some((r: Record<string, unknown>) => r["role"] === "admin") ??
            false;
          const isOrganizer =
            profileResult.rows?.some(
              (r: Record<string, unknown>) => r["role"] === "organizer" || r["role"] === "admin",
            ) ?? false;
          const isCustomer =
            profileResult.rows?.some((r: Record<string, unknown>) => r["role"] === "customer") ??
            false;

          if (!isAdmin && !isOrganizer && !isCustomer) {
            return new Response(JSON.stringify({ error: "Organizer or admin access required" }), {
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
            return new Response(JSON.stringify({ error: "File too large. Max size: 5MB" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          // Upload to storage
          const uploadResult = await uploadToStorage(file, session.user.id);

          if (!uploadResult.success) {
            return new Response(JSON.stringify({ error: uploadResult.error }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(
            JSON.stringify({
              url: uploadResult.url,
              fileName: uploadResult.fileName,
              size: file.size,
              type: file.type,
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
    },
  },
});

async function uploadToStorage(
  file: File,
  userId: string,
): Promise<{ success: boolean; url?: string; fileName?: string; error?: string }> {
  // Check for R2 configuration
  const r2AccountId = process.env.R2_ACCOUNT_ID;
  const r2AccessKeyId = process.env.R2_ACCESS_KEY_ID;
  const r2SecretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  const r2BucketName = process.env.R2_BUCKET_NAME;
  const r2PublicUrl = process.env.R2_PUBLIC_URL;

  if (r2AccountId && r2AccessKeyId && r2SecretAccessKey && r2BucketName) {
    return uploadToR2(file, userId, {
      accountId: r2AccountId,
      accessKeyId: r2AccessKeyId,
      secretAccessKey: r2SecretAccessKey,
      bucketName: r2BucketName,
      publicUrl: r2PublicUrl,
    });
  }

  // Check for S3 configuration
  const s3Region = process.env.S3_REGION;
  const s3AccessKeyId = process.env.S3_ACCESS_KEY_ID;
  const s3SecretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  const s3BucketName = process.env.S3_BUCKET_NAME;
  const s3Endpoint = process.env.S3_ENDPOINT;
  const s3PublicUrl = process.env.S3_PUBLIC_URL;

  if (s3Region && s3AccessKeyId && s3SecretAccessKey && s3BucketName) {
    return uploadToS3(file, userId, {
      region: s3Region,
      accessKeyId: s3AccessKeyId,
      secretAccessKey: s3SecretAccessKey,
      bucketName: s3BucketName,
      endpoint: s3Endpoint,
      publicUrl: s3PublicUrl,
    });
  }

  // Fallback: store as base64 in database (for small images only)
  // This is not recommended for production but works for development
  if (file.size <= 100 * 1024) {
    return uploadToDatabase(file, userId);
  }

  return { success: false, error: "No storage configured. Set up R2 or S3 credentials." };
}

async function uploadToR2(
  file: File,
  userId: string,
  config: {
    accountId: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucketName: string;
    publicUrl?: string;
  },
): Promise<{ success: boolean; url?: string; fileName?: string; error?: string }> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const fileName = `uploads/${userId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
    const publicUrl =
      config.publicUrl ||
      `https://${config.bucketName}.${config.accountId}.r2.cloudflarestorage.com`;

    // Use AWS SDK compatible API for R2
    const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");
    const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");

    const client = new S3Client({
      region: "auto",
      endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });

    await client.send(
      new PutObjectCommand({
        Bucket: config.bucketName,
        Key: fileName,
        Body: buffer,
        ContentType: file.type,
        ACL: "public-read",
      }),
    );

    return { success: true, url: `${publicUrl}/${fileName}`, fileName };
  } catch (error) {
    console.error("[R2 Upload] Error:", error);
    return { success: false, error: "R2 upload failed" };
  }
}

async function uploadToS3(
  file: File,
  userId: string,
  config: {
    region: string;
    accessKeyId: string;
    secretAccessKey: string;
    bucketName: string;
    endpoint?: string;
    publicUrl?: string;
  },
): Promise<{ success: boolean; url?: string; fileName?: string; error?: string }> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const fileName = `uploads/${userId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    const { S3Client, PutObjectCommand } = await import("@aws-sdk/client-s3");

    const client = new S3Client({
      region: config.region,
      endpoint: config.endpoint,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
    });

    await client.send(
      new PutObjectCommand({
        Bucket: config.bucketName,
        Key: fileName,
        Body: buffer,
        ContentType: file.type,
        ACL: "public-read",
      }),
    );

    const publicUrl =
      config.publicUrl || `https://${config.bucketName}.s3.${config.region}.amazonaws.com`;
    return { success: true, url: `${publicUrl}/${fileName}`, fileName };
  } catch (error) {
    console.error("[S3 Upload] Error:", error);
    return { success: false, error: "S3 upload failed" };
  }
}

async function uploadToDatabase(
  file: File,
  userId: string,
): Promise<{ success: boolean; url?: string; fileName?: string; error?: string }> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const base64 = Buffer.from(arrayBuffer).toString("base64");
    const dataUrl = `data:${file.type};base64,${base64}`;

    const fileName = `uploads/${userId}/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;

    if (!db) throw new Error("Database not available");

    // Store in a simple uploads table (create if not exists)
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS uploads (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id TEXT NOT NULL,
        file_name TEXT NOT NULL,
        content_type TEXT NOT NULL,
        data_base64 TEXT NOT NULL,
        size BIGINT NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW()
      )
    `);

    await db.execute(sql`
      INSERT INTO uploads (user_id, file_name, content_type, data_base64, size)
      VALUES (${userId}, ${fileName}, ${file.type}, ${dataUrl}, ${file.size})
    `);

    // Return a data URL (not ideal for production but works for small images)
    return { success: true, url: dataUrl, fileName };
  } catch (error) {
    console.error("[Database Upload] Error:", error);
    return { success: false, error: "Database upload failed" };
  }
}
