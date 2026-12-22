import { Client } from "pg";
import { hashPassword, verifyPassword } from "better-auth/crypto";

const pooledUrl =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();

  // Test password hashing and verification
  const password = "testpassword123";
  const hash = await hashPassword(password);
  console.log("Hash:", hash);

  const isValid = await verifyPassword({ hash, password });
  console.log("Verify correct password:", isValid);

  const isInvalid = await verifyPassword({ hash, password: "wrongpassword" });
  console.log("Verify wrong password:", isInvalid);

  // Test with the database
  const email = "test" + Date.now() + "@example.com";
  const name = "Test User";
  const sessionToken = "session_" + crypto.randomUUID();
  const sessionExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const verificationToken = "verify_" + crypto.randomUUID();
  const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  const result = await client.query(
    `
    SELECT * FROM register_user_with_profile(
      $1, $2, $3, $4, $5, $6, $7
    )
  `,
    [email, hash, name, sessionToken, sessionExpiresAt, verificationToken, verificationExpiresAt],
  );

  console.log("Registration result:", result.rows[0]);

  // Verify password from database
  const accountResult = await client.query(`SELECT password FROM account WHERE user_id = $1`, [
    result.rows[0].user_id,
  ]);
  const storedHash = accountResult.rows[0].password;
  console.log("Stored hash:", storedHash);

  const verifyCorrect = await verifyPassword({ hash: storedHash, password });
  console.log("Verify correct password from DB:", verifyCorrect);

  const verifyWrong = await verifyPassword({ hash: storedHash, password: "wrongpassword" });
  console.log("Verify wrong password from DB:", verifyWrong);

  // Cleanup
  await client.query(`DELETE FROM user_profile_map WHERE user_id = $1`, [result.rows[0].user_id]);
  await client.query(`DELETE FROM user_roles WHERE user_id = $1`, [result.rows[0].profile_id]);
  await client.query(`DELETE FROM profiles WHERE id = $1`, [result.rows[0].profile_id]);
  await client.query(`DELETE FROM session WHERE user_id = $1`, [result.rows[0].user_id]);
  await client.query(`DELETE FROM verification WHERE identifier = $1`, [email]);
  await client.query(`DELETE FROM account WHERE user_id = $1`, [result.rows[0].user_id]);
  await client.query(`DELETE FROM "user" WHERE id = $1`, [result.rows[0].user_id]);

  console.log("Cleanup done");
  await client.end();
}

test().catch(console.error);
