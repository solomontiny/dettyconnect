import { Client } from "pg";
const pooledUrl = "postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require";
const client = new Client({ connectionString: pooledUrl, ssl: { rejectUnauthorized: false } });

async function fixRegisterFunction() {
  await client.connect();
  
  try {
    // Update register_user_with_profile to also insert into user_profile_map
    console.log("Updating register_user_with_profile function...");
    await client.query(`
      CREATE OR REPLACE FUNCTION public.register_user_with_profile(
          p_email text,
          p_password_hash text,
          p_name text,
          p_session_token text,
          p_session_expires_at timestamptz,
          p_verification_token text,
          p_verification_expires_at timestamptz
      ) RETURNS TABLE (
          user_id text,
          profile_id uuid,
          session_token text,
          verification_token text
      ) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
      DECLARE
          v_user_id text := gen_random_uuid()::text;
          v_profile_id uuid := gen_random_uuid();
          v_existing_profile_id uuid;
      BEGIN
          -- Insert user
          INSERT INTO public."user" (id, name, email, email_verified, created_at, updated_at)
          VALUES (v_user_id, p_name, p_email, false, now(), now());

          -- Insert account (email/password)
          INSERT INTO public.account (id, account_id, provider_id, user_id, password, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_email, 'email', v_user_id, p_password_hash, now(), now());

          -- Insert session
          INSERT INTO public.session (id, token, expires_at, user_id, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_session_token, p_session_expires_at, v_user_id, now(), now());

          -- Insert verification token
          INSERT INTO public.verification (id, identifier, value, expires_at, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_email, p_verification_token, p_verification_expires_at, now(), now());

          -- Insert profile
          INSERT INTO public.profiles (id, full_name, created_at, updated_at)
          VALUES (v_profile_id, p_name, now(), now());

          -- Insert default customer role
          INSERT INTO public.user_roles (user_id, role, created_at)
          VALUES (v_profile_id, 'customer', now());

          -- Insert user-profile mapping with safe conflict handling
          -- DO NOTHING on conflict, then verify
          INSERT INTO public.user_profile_map (user_id, profile_id, created_at)
          VALUES (v_user_id, v_profile_id, now())
          ON CONFLICT DO NOTHING;

          -- Verify the mapping was created correctly
          SELECT profile_id INTO v_existing_profile_id
          FROM public.user_profile_map
          WHERE user_id = v_user_id;

          IF v_existing_profile_id IS NULL THEN
              RAISE EXCEPTION 'Failed to create user-profile mapping (user_id conflict)';
          END IF;

          IF v_existing_profile_id != v_profile_id THEN
              RAISE EXCEPTION 'User already mapped to a different profile';
          END IF;

          RETURN QUERY SELECT v_user_id, v_profile_id, p_session_token, p_verification_token;
      EXCEPTION WHEN unique_violation THEN
          -- Clean up on conflict (email already exists)
          RAISE EXCEPTION 'User with this email already exists';
      END;
      $$;
    `);
    console.log("Done.");
    
    // Verify the updated function
    const res = await client.query(`
      SELECT prosrc FROM pg_proc p
      JOIN pg_namespace n ON p.pronamespace = n.oid
      WHERE n.nspname = 'public' AND p.proname = 'register_user_with_profile'
    `);
    console.log("\nUpdated register_user_with_profile function body:");
    console.log(res.rows[0]?.prosrc);
    
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.end();
  }
}

fixRegisterFunction();
