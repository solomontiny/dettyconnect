import { Client } from 'pg';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function createFunctions() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    // Drop existing process_payment_atomic if exists
    await client.query('DROP FUNCTION IF EXISTS public.process_payment_atomic(uuid, text, text)');
    console.log('Dropped existing process_payment_atomic');
    
    // Create atomic functions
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
      BEGIN
          INSERT INTO public."user" (id, name, email, email_verified, created_at, updated_at)
          VALUES (v_user_id, p_name, p_email, false, now(), now());
  
          INSERT INTO public.account (id, account_id, provider_id, user_id, password, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_email, 'email', v_user_id, p_password_hash, now(), now());
  
          INSERT INTO public.session (id, token, expires_at, user_id, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_session_token, p_session_expires_at, v_user_id, now(), now());
  
          INSERT INTO public.verification (id, identifier, value, expires_at, created_at, updated_at)
          VALUES (gen_random_uuid()::text, p_email, p_verification_token, p_verification_expires_at, now(), now());
  
          INSERT INTO public.profiles (id, full_name, updated_at)
          VALUES (v_profile_id, p_name, now());
  
          INSERT INTO public.user_roles (user_id, role, created_at)
          VALUES (v_profile_id, 'customer', now());
  
          RETURN QUERY SELECT v_user_id, v_profile_id, p_session_token, p_verification_token;
      EXCEPTION WHEN unique_violation THEN
          RAISE EXCEPTION 'User with this email already exists';
      END;
      $$;
    `);
    console.log('Created register_user_with_profile');
    
    await client.query(`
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
    console.log('Created verify_email_token');
    
    await client.query(`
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
    console.log('Created reset_password_with_token');
    
    await client.query(`
      CREATE OR REPLACE FUNCTION public.link_oauth_account(
          p_user_id text,
          p_provider_id text,
          p_account_id text,
          p_access_token text,
          p_refresh_token text,
          p_id_token text,
          p_access_token_expires_at timestamptz,
          p_refresh_token_expires_at timestamptz,
          p_scope text
      ) RETURNS TABLE (
          success boolean,
          account_id text
      ) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
      DECLARE
          v_account_id text := gen_random_uuid()::text;
      BEGIN
          IF NOT EXISTS (SELECT 1 FROM public."user" WHERE id = p_user_id) THEN
              RETURN QUERY SELECT false, null;
              RETURN;
          END IF;
  
          INSERT INTO public.account (id, account_id, provider_id, user_id, access_token, refresh_token, id_token, access_token_expires_at, refresh_token_expires_at, scope, created_at, updated_at)
          VALUES (v_account_id, p_account_id, p_provider_id, p_user_id, p_access_token, p_refresh_token, p_id_token, p_access_token_expires_at, p_refresh_token_expires_at, p_scope, now(), now());
  
          RETURN QUERY SELECT true, v_account_id;
      EXCEPTION WHEN unique_violation THEN
          RETURN QUERY SELECT false, null;
      END;
      $$;
    `);
    console.log('Created link_oauth_account');
    
    await client.query(`
      CREATE OR REPLACE FUNCTION public.create_order_with_inventory(
          p_user_id uuid,
          p_event_id uuid,
          p_ticket_type_id uuid,
          p_quantity integer,
          p_transaction_reference text
      ) RETURNS TABLE (
          success boolean,
          order_id uuid,
          message text,
          amount_ngn integer
      ) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
      DECLARE
          v_ticket_type public.ticket_types%ROWTYPE;
          v_event public.events%ROWTYPE;
          v_available integer;
          v_price_ngn integer;
          v_order_id uuid := gen_random_uuid();
          v_order_item_id uuid := gen_random_uuid();
      BEGIN
          SELECT * INTO v_ticket_type
          FROM public.ticket_types
          WHERE id = p_ticket_type_id
          FOR UPDATE;
  
          IF NOT FOUND THEN
              RETURN QUERY SELECT false, null, 'Ticket type not found', 0;
              RETURN;
          END IF;
  
          SELECT * INTO v_event
          FROM public.events
          WHERE id = p_event_id
          FOR SHARE;
  
          IF NOT FOUND OR v_event.status != 'published' THEN
              RETURN QUERY SELECT false, null, 'Event not available for booking', 0;
              RETURN;
          END IF;
  
          v_available := v_ticket_type.total_quantity - COALESCE(v_ticket_type.reserved_quantity, 0) - COALESCE(v_ticket_type.sold_quantity, 0);
  
          IF v_available < p_quantity THEN
              RETURN QUERY SELECT false, null, 'Not enough tickets available', 0;
              RETURN;
          END IF;
  
          IF v_ticket_type.sales_start_at IS NOT NULL AND v_ticket_type.sales_start_at > now() THEN
              RETURN QUERY SELECT false, null, 'Ticket sales have not started', 0;
              RETURN;
          END IF;
          IF v_ticket_type.sales_end_at IS NOT NULL AND v_ticket_type.sales_end_at < now() THEN
              RETURN QUERY SELECT false, null, 'Ticket sales have ended', 0;
              RETURN;
          END IF;
  
          IF p_quantity > v_ticket_type.max_per_customer THEN
              RETURN QUERY SELECT false, null, 'Exceeds maximum tickets per customer', 0;
              RETURN;
          END IF;
  
          v_price_ngn := v_ticket_type.price_ngn * p_quantity;
  
          INSERT INTO public.orders (id, user_id, event_id, quantity, amount_ngn, transaction_reference, payment_status, created_at, updated_at)
          VALUES (v_order_id, p_user_id, p_event_id, p_quantity, v_price_ngn, p_transaction_reference, 'pending', now(), now());
  
          INSERT INTO public.order_items (id, order_id, ticket_type_id, quantity, unit_price_ngn, created_at)
          VALUES (v_order_item_id, v_order_id, p_ticket_type_id, p_quantity, v_ticket_type.price_ngn, now());
  
          UPDATE public.ticket_types
          SET reserved_quantity = COALESCE(reserved_quantity, 0) + p_quantity,
              updated_at = now()
          WHERE id = p_ticket_type_id;
  
          RETURN QUERY SELECT true, v_order_id, 'Order created successfully', v_price_ngn;
      EXCEPTION WHEN unique_violation THEN
          RETURN QUERY SELECT false, null, 'Duplicate transaction reference', 0;
      END;
      $$;
    `);
    console.log('Created create_order_with_inventory');
    
    await client.query(`
      CREATE OR REPLACE FUNCTION public.process_payment_atomic(
          p_order_id uuid,
          p_provider_reference text,
          p_provider text DEFAULT 'paystack'
      ) RETURNS TABLE (
          success boolean,
          message text,
          tickets_issued integer
      ) LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
      DECLARE
          v_order public.orders%ROWTYPE;
          v_order_item public.order_items%ROWTYPE;
          v_ticket_type public.ticket_types%ROWTYPE;
          v_tickets_issued integer := 0;
          v_qr_code text;
          v_ticket_id uuid;
      BEGIN
          SELECT * INTO v_order
          FROM public.orders
          WHERE id = p_order_id
          FOR UPDATE;
  
          IF NOT FOUND THEN
              RETURN QUERY SELECT false, 'Order not found', 0;
              RETURN;
          END IF;
  
          IF v_order.payment_status = 'paid' THEN
              RETURN QUERY SELECT true, 'Already processed', 0;
              RETURN;
          END IF;
  
          FOR v_order_item IN
              SELECT * FROM public.order_items WHERE order_id = p_order_id
          LOOP
              SELECT * INTO v_ticket_type
              FROM public.ticket_types
              WHERE id = v_order_item.ticket_type_id
              FOR UPDATE;
  
              IF NOT FOUND THEN
                  RAISE EXCEPTION 'Ticket type not found for order item';
              END IF;
  
              UPDATE public.ticket_types
              SET reserved_quantity = GREATEST(COALESCE(reserved_quantity, 0) - v_order_item.quantity, 0),
                  sold_quantity = COALESCE(sold_quantity, 0) + v_order_item.quantity,
                  updated_at = now()
              WHERE id = v_order_item.ticket_type_id;
  
              FOR i IN 1..v_order_item.quantity LOOP
                  v_qr_code := 'DCT-' || encode(gen_random_bytes(12), 'hex') || '-' || i;
                  v_ticket_id := gen_random_uuid();
  
                  INSERT INTO public.tickets (id, order_id, user_id, event_id, ticket_type_id, status, qr_code, created_at, updated_at)
                  VALUES (v_ticket_id, p_order_id, v_order.user_id, v_order.event_id, v_order_item.ticket_type_id, 'valid', v_qr_code, now(), now());
  
                  v_tickets_issued := v_tickets_issued + 1;
              END LOOP;
          END LOOP;
  
          UPDATE public.orders
          SET payment_status = 'paid', updated_at = now()
          WHERE id = p_order_id;
  
          INSERT INTO public.payments (id, order_id, provider, provider_reference, status, verified_at, updated_at)
          VALUES (gen_random_uuid(), p_order_id, p_provider, p_provider_reference, 'verified', now(), now())
          ON CONFLICT (order_id) DO UPDATE SET
              provider_reference = EXCLUDED.provider_reference,
              status = EXCLUDED.status,
              verified_at = EXCLUDED.verified_at,
              updated_at = EXCLUDED.updated_at;
  
          RETURN QUERY SELECT true, 'Payment processed successfully', v_tickets_issued;
      END;
      $$;
    `);
    console.log('Created process_payment_atomic');
    
    await client.query(`
      CREATE OR REPLACE FUNCTION public.has_role(
          p_user_id uuid,
          p_role public.app_role
      ) RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
          SELECT EXISTS (
              SELECT 1 FROM public.user_roles
              WHERE user_id = p_user_id AND role = p_role
          );
      $$;
    `);
    console.log('Created has_role');
    
    console.log('All functions created successfully!');
  } catch (error) {
    console.error('Error:', error.message);
    console.error(error.stack);
  } finally {
    await client.end();
  }
}

createFunctions().catch(console.error);