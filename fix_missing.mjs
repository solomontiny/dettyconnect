import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);

async function run() {
  // Create user_profile_map table
  try {
    await sql`CREATE TABLE public.user_profile_map (
      user_id text NOT NULL UNIQUE,
      profile_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
      created_at timestamptz DEFAULT now() NOT NULL,
      PRIMARY KEY (user_id)
    )`;
    console.log("user_profile_map table created");
  } catch (e) {
    console.error("user_profile_map error:", e.message);
  }

  // Create register_user_with_profile function
  try {
    await sql.unsafe(`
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
          INSERT INTO public."user" (id, name, email, email_verified, created_at, updated_at)
          VALUES (v_user_id, p_name, p_email, false, now(), now());

          INSERT INTO public.account (id, account_id, provider_id, user_id, password, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_email, 'email', v_user_id, p_password_hash, now(), now());

          INSERT INTO public.session (id, token, expires_at, user_id, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_session_token, p_session_expires_at, v_user_id, now(), now());

          INSERT INTO public.verification (id, identifier, value, expires_at, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_email, p_verification_token, p_verification_expires_at, now(), now());

          INSERT INTO public.profiles (id, full_name, created_at, updated_at)
          VALUES (v_profile_id, p_name, now(), now());

          INSERT INTO public.user_roles (user_id, role, created_at)
          VALUES (v_profile_id, 'customer', now());

          INSERT INTO public.user_profile_map (user_id, profile_id, created_at)
          VALUES (v_user_id, v_profile_id, now())
          ON CONFLICT DO NOTHING;

          SELECT m.profile_id INTO v_existing_profile_id
          FROM public.user_profile_map m
          WHERE m.user_id = v_user_id;

          IF v_existing_profile_id IS NULL THEN
              RAISE EXCEPTION 'Failed to create user-profile mapping (user_id conflict)';
          END IF;

          IF v_existing_profile_id != v_profile_id THEN
              RAISE EXCEPTION 'User already mapped to a different profile';
          END IF;

          RETURN QUERY SELECT v_user_id, v_profile_id, p_session_token, p_verification_token;
      EXCEPTION WHEN unique_violation THEN
          RAISE EXCEPTION 'User with this email already exists';
      END;
      $$;
    `);
    console.log("register_user_with_profile function created");
  } catch (e) {
    console.error("register_user_with_profile error:", e.message);
  }

  // Create verify_email_token function
  try {
    await sql.unsafe(`
      CREATE OR REPLACE FUNCTION public.verify_email_token(
          p_token text
      ) RETURNS TABLE (
          success boolean,
          user_id text,
          email text
      ) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
      DECLARE
          v_verification public.verification%ROWTYPE;
          v_user public."user"%ROWTYPE;
      BEGIN
          SELECT * INTO v_verification
          FROM public.verification
          WHERE value = p_token AND expires_at > now()
          FOR UPDATE;

          IF NOT FOUND THEN
              RETURN QUERY SELECT false, null, null;
              RETURN;
          END IF;

          SELECT * INTO v_user
          FROM public."user"
          WHERE email = v_verification.identifier;

          IF NOT FOUND THEN
              RETURN QUERY SELECT false, null, null;
              RETURN;
          END IF;

          UPDATE public."user"
          SET email_verified = true, updated_at = now()
          WHERE id = v_user.id;

          DELETE FROM public.verification WHERE id = v_verification.id;

          RETURN QUERY SELECT true, v_user.id, v_user.email;
      END;
      $$;
    `);
    console.log("verify_email_token function created");
  } catch (e) {
    console.error("verify_email_token error:", e.message);
  }

  // Create reset_password_with_token function
  try {
    await sql.unsafe(`
      CREATE OR REPLACE FUNCTION public.reset_password_with_token(
          p_token text,
          p_new_password_hash text
      ) RETURNS TABLE (
          success boolean,
          user_id text
      ) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
      DECLARE
          v_verification public.verification%ROWTYPE;
          v_user public."user"%ROWTYPE;
      BEGIN
          SELECT * INTO v_verification
          FROM public.verification
          WHERE value = p_token AND expires_at > now()
          FOR UPDATE;

          IF NOT FOUND THEN
              RETURN QUERY SELECT false, null;
              RETURN;
          END IF;

          SELECT * INTO v_user
          FROM public."user"
          WHERE email = v_verification.identifier;

          IF NOT FOUND THEN
              RETURN QUERY SELECT false, null;
              RETURN;
          END IF;

          UPDATE public.account
          SET password = p_new_password_hash, updated_at = now()
          WHERE user_id = v_user.id AND provider_id = 'email';

          DELETE FROM public.verification WHERE id = v_verification.id;

          RETURN QUERY SELECT true, v_user.id;
      END;
      $$;
    `);
    console.log("reset_password_with_token function created");
  } catch (e) {
    console.error("reset_password_with_token error:", e.message);
  }

  // Grant permissions
  try {
    await sql`GRANT EXECUTE ON FUNCTION public.register_user_with_profile(text, text, text, text, timestamptz, text, timestamptz) TO authenticated`;
    await sql`GRANT EXECUTE ON FUNCTION public.verify_email_token(text) TO authenticated`;
    await sql`GRANT EXECUTE ON FUNCTION public.reset_password_with_token(text, text) TO authenticated`;
    console.log("Permissions granted");
  } catch (e) {
    console.error("Grant error:", e.message);
  }

  // Verify
  const tables =
    await sql`SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('user', 'session', 'account', 'verification', 'user_profile_map', 'profiles', 'user_roles')`;
  console.log("Tables:", tables);

  const funcs =
    await sql`SELECT proname FROM pg_proc WHERE pronamespace = 'public'::regnamespace AND proname IN ('register_user_with_profile', 'verify_email_token', 'reset_password_with_token', 'create_order_with_inventory', 'process_payment_atomic', 'has_role')`;
  console.log("Functions:", funcs);
}

run().catch(console.error);
