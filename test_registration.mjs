import { Client } from "pg";
const pooledUrl =
  "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function test() {
  await client.connect();

  const email = "test" + Date.now() + "@example.com";
  const passwordHash = "hashed_password";
  const name = "Test User";
  const sessionToken = "session_" + crypto.randomUUID();
  const sessionExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
  const verificationToken = "verify_" + crypto.randomUUID();
  const verificationExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

  try {
    const result = await client.query(
      `
      SELECT * FROM register_user_with_profile(
        $1, $2, $3, $4, $5, $6, $7
      )
    `,
      [
        email,
        passwordHash,
        name,
        sessionToken,
        sessionExpiresAt,
        verificationToken,
        verificationExpiresAt,
      ],
    );

    console.log("Registration result:", result.rows[0]);

    // Check user_profile_map
    const mapResult = await client.query(`SELECT * FROM user_profile_map WHERE user_id = $1`, [
      result.rows[0].user_id,
    ]);
    console.log("user_profile_map:", mapResult.rows[0]);

    // Check profiles
    const profileResult = await client.query(`SELECT * FROM profiles WHERE id = $1`, [
      result.rows[0].profile_id,
    ]);
    console.log("profile:", profileResult.rows[0]);

    // Check user_roles
    const roleResult = await client.query(`SELECT * FROM user_roles WHERE user_id = $1`, [
      result.rows[0].profile_id,
    ]);
    console.log("user_roles:", roleResult.rows);

    // Check user
    const userResult = await client.query(`SELECT * FROM "user" WHERE id = $1`, [
      result.rows[0].user_id,
    ]);
    console.log("user:", userResult.rows[0]);

    // Check account
    const accountResult = await client.query(`SELECT * FROM account WHERE user_id = $1`, [
      result.rows[0].user_id,
    ]);
    console.log("account:", accountResult.rows[0]);

    // Check session
    const sessionResult = await client.query(`SELECT * FROM session WHERE user_id = $1`, [
      result.rows[0].user_id,
    ]);
    console.log("session:", sessionResult.rows[0]);

    // Check verification
    const verificationResult = await client.query(
      `SELECT * FROM verification WHERE identifier = $1`,
      [email],
    );
    console.log("verification:", verificationResult.rows[0]);

    // Test duplicate registration (should fail)
    try {
      await client.query(
        `
        SELECT * FROM register_user_with_profile(
          $1, $2, $3, $4, $5, $6, $7
        )
      `,
        [
          email,
          passwordHash,
          name,
          sessionToken,
          sessionExpiresAt,
          verificationToken,
          verificationExpiresAt,
        ],
      );
      console.log("ERROR: Duplicate registration should have failed");
    } catch (e) {
      console.log("Duplicate registration correctly failed:", e.message);
    }

    // Test second registration with different email
    const email2 = "test2" + Date.now() + "@example.com";
    const result2 = await client.query(
      `
      SELECT * FROM register_user_with_profile(
        $1, $2, $3, $4, $5, $6, $7
      )
    `,
      [
        email2,
        passwordHash,
        name,
        sessionToken,
        sessionExpiresAt,
        verificationToken,
        verificationExpiresAt,
      ],
    );
    console.log("Second registration result:", result2.rows[0]);

    // Try to manually insert conflicting mapping
    try {
      await client.query(
        `
        INSERT INTO user_profile_map (user_id, profile_id) VALUES ($1, $2)
      `,
        [result2.rows[0].user_id, "00000000-0000-0000-0000-000000000001"],
      );
      console.log("ERROR: Conflicting mapping should have failed");
    } catch (e) {
      console.log("Conflicting mapping correctly failed:", e.message);
    }
  } catch (e) {
    console.error("Test error:", e.message);
  } finally {
    await client.end();
  }
}

test().catch(console.error);
