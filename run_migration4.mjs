import { Client } from 'pg';
import * as fs from 'fs';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function runMigration() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    // Step 1: Create enums
    console.log('Creating enums...');
    await client.query(`
      DO $$ BEGIN CREATE TYPE public.app_role AS ENUM ('customer', 'organizer', 'admin', 'staff'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
      DO $$ BEGIN CREATE TYPE public.event_status AS ENUM ('draft', 'pending', 'published', 'cancelled', 'rejected'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
      DO $$ BEGIN CREATE TYPE public.payment_status AS ENUM ('pending', 'paid', 'failed', 'expired', 'refunded'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
      DO $$ BEGIN CREATE TYPE public.ticket_status AS ENUM ('pending_payment', 'valid', 'used', 'cancelled'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
      DO $$ BEGIN CREATE TYPE public.checkin_result AS ENUM ('valid', 'already_used', 'invalid'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
      DO $$ BEGIN CREATE TYPE public.organizer_verification AS ENUM ('pending', 'verified', 'suspended'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
    `);
    console.log('Enums created');
    
    // Step 2: Create Better Auth tables
    console.log('Creating Better Auth tables...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS public."user" (
          id text PRIMARY KEY NOT NULL,
          name text NOT NULL,
          email text NOT NULL UNIQUE,
          email_verified boolean DEFAULT false NOT NULL,
          image text,
          created_at timestamp DEFAULT now() NOT NULL,
          updated_at timestamp DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.session (
          id text PRIMARY KEY NOT NULL,
          expires_at timestamp NOT NULL,
          token text NOT NULL UNIQUE,
          created_at timestamp DEFAULT now() NOT NULL,
          updated_at timestamp DEFAULT now() NOT NULL,
          ip_address text,
          user_agent text,
          user_id text NOT NULL REFERENCES public."user"(id) ON DELETE CASCADE
      );
      
      CREATE TABLE IF NOT EXISTS public.account (
          id text PRIMARY KEY NOT NULL,
          account_id text NOT NULL,
          provider_id text NOT NULL,
          user_id text NOT NULL REFERENCES public."user"(id) ON DELETE CASCADE,
          access_token text,
          refresh_token text,
          id_token text,
          access_token_expires_at timestamp,
          refresh_token_expires_at timestamp,
          scope text,
          password text,
          created_at timestamp DEFAULT now() NOT NULL,
          updated_at timestamp DEFAULT now() NOT NULL,
          UNIQUE(provider_id, account_id)
      );
      
      CREATE TABLE IF NOT EXISTS public.verification (
          id text PRIMARY KEY NOT NULL,
          identifier text NOT NULL,
          value text NOT NULL,
          expires_at timestamp NOT NULL,
          created_at timestamp DEFAULT now() NOT NULL,
          updated_at timestamp DEFAULT now() NOT NULL
      );
    `);
    console.log('Better Auth tables created');
    
    // Step 3: Create DETTYCONNECT tables (except profiles and user_roles which exist)
    console.log('Creating DETTYCONNECT tables...');
    await client.query(`
      CREATE TABLE IF NOT EXISTS public.organizers (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
          business_name text NOT NULL,
          contact_email text NOT NULL,
          phone text,
          verification_status public.organizer_verification NOT NULL DEFAULT 'pending',
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.events (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          organizer_id uuid NOT NULL REFERENCES public.organizers(id) ON DELETE CASCADE,
          name text NOT NULL,
          slug text NOT NULL UNIQUE,
          description text NOT NULL DEFAULT '',
          category text NOT NULL,
          banner_url text,
          starts_at timestamptz NOT NULL,
          ends_at timestamptz,
          venue text NOT NULL,
          address text NOT NULL DEFAULT '',
          city text NOT NULL DEFAULT 'Lagos',
          status public.event_status NOT NULL DEFAULT 'pending',
          is_featured boolean NOT NULL DEFAULT false,
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.ticket_types (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
          name text NOT NULL,
          price_ngn integer NOT NULL DEFAULT 0 CHECK (price_ngn >= 0),
          total_quantity integer NOT NULL DEFAULT 0 CHECK (total_quantity >= 0),
          max_per_customer integer NOT NULL DEFAULT 5 CHECK (max_per_customer > 0),
          sales_start_at timestamptz,
          sales_end_at timestamptz,
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.saved_events (
          user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
          event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
          created_at timestamptz DEFAULT now() NOT NULL,
          PRIMARY KEY (user_id, event_id)
      );
      
      CREATE TABLE IF NOT EXISTS public.orders (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
          event_id uuid NOT NULL REFERENCES public.events(id),
          quantity integer NOT NULL CHECK (quantity > 0),
          amount_ngn integer NOT NULL CHECK (amount_ngn >= 0),
          transaction_reference text NOT NULL UNIQUE,
          payment_status public.payment_status NOT NULL DEFAULT 'pending',
          created_at timestamptz DEFAULT now() NOT NULL,
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.order_items (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
          ticket_type_id uuid NOT NULL REFERENCES public.ticket_types(id),
          quantity integer NOT NULL CHECK (quantity > 0),
          unit_price_ngn integer NOT NULL CHECK (unit_price_ngn >= 0),
          created_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.payments (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE CASCADE,
          provider text NOT NULL DEFAULT 'paystack',
          provider_reference text UNIQUE,
          status text NOT NULL DEFAULT 'pending',
          verified_at timestamptz,
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.tickets (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
          user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
          event_id uuid NOT NULL REFERENCES public.events(id),
          ticket_type_id uuid NOT NULL REFERENCES public.ticket_types(id) ON DELETE CASCADE,
          status public.ticket_status NOT NULL DEFAULT 'pending_payment',
          qr_code text NOT NULL UNIQUE,
          checked_in_at timestamptz,
          created_at timestamptz DEFAULT now() NOT NULL,
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.event_checkins (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          ticket_id uuid NOT NULL UNIQUE REFERENCES public.tickets(id),
          event_id uuid NOT NULL REFERENCES public.events(id),
          staff_user_id uuid REFERENCES public.profiles(id),
          checked_in_at timestamptz DEFAULT now() NOT NULL,
          result public.checkin_result NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.featured_events (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          event_id uuid NOT NULL UNIQUE REFERENCES public.events(id) ON DELETE CASCADE,
          starts_at timestamptz NOT NULL,
          ends_at timestamptz NOT NULL,
          price_ngn integer NOT NULL DEFAULT 0 CHECK (price_ngn >= 0),
          created_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.platform_settings (
          key text PRIMARY KEY,
          value jsonb NOT NULL DEFAULT '{}'::jsonb,
          updated_at timestamptz DEFAULT now() NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS public.audit_logs (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          actor_user_id uuid REFERENCES public.profiles(id),
          action text NOT NULL,
          target_type text NOT NULL,
          target_id uuid,
          details jsonb NOT NULL DEFAULT '{}'::jsonb,
          created_at timestamptz DEFAULT now() NOT NULL
      );
    `);
    console.log('DETTYCONNECT tables created');
    
    // Step 4: Create indexes
    console.log('Creating indexes...');
    await client.query(`
      CREATE INDEX IF NOT EXISTS events_status_starts_at_idx ON public.events(status, starts_at);
      CREATE INDEX IF NOT EXISTS events_organizer_id_idx ON public.events(organizer_id);
      CREATE INDEX IF NOT EXISTS orders_user_id_created_at_idx ON public.orders(user_id, created_at DESC);
      CREATE INDEX IF NOT EXISTS orders_event_id_idx ON public.orders(event_id);
      CREATE INDEX IF NOT EXISTS ticket_types_event_id_idx ON public.ticket_types(event_id);
      CREATE INDEX IF NOT EXISTS tickets_order_id_idx ON public.tickets(order_id);
      CREATE INDEX IF NOT EXISTS tickets_user_id_idx ON public.tickets(user_id);
      CREATE INDEX IF NOT EXISTS tickets_event_id_idx ON public.tickets(event_id);
      CREATE INDEX IF NOT EXISTS tickets_qr_code_idx ON public.tickets(qr_code);
      CREATE INDEX IF NOT EXISTS audit_logs_created_at_idx ON public.audit_logs(created_at DESC);
      CREATE UNIQUE INDEX IF NOT EXISTS unique_user_role ON public.user_roles(user_id, role);
    `);
    console.log('Indexes created');
    
    // Step 5: Create atomic functions
    console.log('Creating atomic functions...');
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
          v_order_items public.order_items%ROWTYPE[];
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
  
          SELECT * INTO v_order_items
          FROM public.order_items
          WHERE order_id = p_order_id;
  
FOREACH v_order_item SLICE 1 IN ARRAY v_order_items LOOP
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
    console.log('Atomic functions created');
    
    console.log('Migration completed successfully!');
  } catch (error) {
    console.error('Migration error:', error.message);
    console.error(error.stack);
  } finally {
    await client.end();
  }
}

runMigration().catch(console.error);