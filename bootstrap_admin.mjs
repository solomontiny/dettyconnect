import { neon } from "@neondatabase/serverless";
import { hashPassword } from "better-auth/crypto";

const sql = neon(process.env.DATABASE_URL);

async function bootstrapAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@dettyconnect.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const adminName = process.env.ADMIN_NAME || "Admin User";

  console.log(`Bootstrapping admin user: ${adminEmail}`);

  // Check if admin already exists
  const existing = await sql`SELECT * FROM public."user" WHERE email = ${adminEmail}`;
  if (existing.length > 0) {
    console.log("Admin user already exists");
    return;
  }

  const passwordHash = await hashPassword(adminPassword);
  const sessionToken = crypto.randomUUID();
  const sessionExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
  const verificationToken = crypto.randomUUID();
  const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

  const result = await sql`
    SELECT * FROM public.register_user_with_profile(
      ${adminEmail},
      ${passwordHash},
      ${adminName},
      ${sessionToken},
      ${sessionExpiresAt.toISOString()},
      ${verificationToken},
      ${verificationExpiresAt.toISOString()}
    )
  `;

  const row = result[0];
  if (!row) {
    throw new Error("Failed to create admin user");
  }

  const userId = row.user_id;
  const profileId = row.profile_id;

  // Update user to be email verified
  await sql`UPDATE public."user" SET email_verified = true WHERE id = ${userId}`;

  // Add admin role
  await sql`INSERT INTO public.user_roles (user_id, role) VALUES (${profileId}, 'admin') ON CONFLICT DO NOTHING`;

  console.log("Admin user created successfully!");
  console.log(`User ID: ${userId}`);
  console.log(`Profile ID: ${profileId}`);
  console.log(`Email: ${adminEmail}`);
  console.log(`Password: ${adminPassword}`);
  console.log("\nIMPORTANT: Change the password after first login!");
}

bootstrapAdmin().catch(console.error);
