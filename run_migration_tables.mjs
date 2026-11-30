import { Client } from 'pg';

const pooledUrl = 'postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp-pooler.c-15.us-east-1.aws.neon.tech/neondb?channel_binding=require&sslmode=require';
const client = new Client({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
});

async function runMigration() {
  try {
    await client.connect();
    console.log('Connected to database');
    
    // Create tables one by one
    const tables = [
      `CREATE TABLE IF NOT EXISTS public.organizers (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id uuid NOT NULL UNIQUE REFERENCES public.profiles(id) ON DELETE CASCADE,
          business_name text NOT NULL,
          contact_email text NOT NULL,
          phone text,
          verification_status public.organizer_verification NOT NULL DEFAULT 'pending',
          updated_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.events (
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
      )`,
      `CREATE TABLE IF NOT EXISTS public.ticket_types (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
          name text NOT NULL,
          price_ngn integer NOT NULL DEFAULT 0 CHECK (price_ngn >= 0),
          total_quantity integer NOT NULL DEFAULT 0 CHECK (total_quantity >= 0),
          max_per_customer integer NOT NULL DEFAULT 5 CHECK (max_per_customer > 0),
          sales_start_at timestamptz,
          sales_end_at timestamptz,
          updated_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.saved_events (
          user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
          event_id uuid NOT NULL REFERENCES public.events(id) ON DELETE CASCADE,
          created_at timestamptz DEFAULT now() NOT NULL,
          PRIMARY KEY (user_id, event_id)
      )`,
      `CREATE TABLE IF NOT EXISTS public.orders (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
          event_id uuid NOT NULL REFERENCES public.events(id),
          quantity integer NOT NULL CHECK (quantity > 0),
          amount_ngn integer NOT NULL CHECK (amount_ngn >= 0),
          transaction_reference text NOT NULL UNIQUE,
          payment_status public.payment_status NOT NULL DEFAULT 'pending',
          created_at timestamptz DEFAULT now() NOT NULL,
          updated_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.order_items (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
          ticket_type_id uuid NOT NULL REFERENCES public.ticket_types(id),
          quantity integer NOT NULL CHECK (quantity > 0),
          unit_price_ngn integer NOT NULL CHECK (unit_price_ngn >= 0),
          created_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.payments (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          order_id uuid NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE CASCADE,
          provider text NOT NULL DEFAULT 'paystack',
          provider_reference text UNIQUE,
          status text NOT NULL DEFAULT 'pending',
          verified_at timestamptz,
          updated_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.tickets (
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
      )`,
      `CREATE TABLE IF NOT EXISTS public.event_checkins (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          ticket_id uuid NOT NULL UNIQUE REFERENCES public.tickets(id),
          event_id uuid NOT NULL REFERENCES public.events(id),
          staff_user_id uuid REFERENCES public.profiles(id),
          checked_in_at timestamptz DEFAULT now() NOT NULL,
          result public.checkin_result NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.featured_events (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          event_id uuid NOT NULL UNIQUE REFERENCES public.events(id) ON DELETE CASCADE,
          starts_at timestamptz NOT NULL,
          ends_at timestamptz NOT NULL,
          price_ngn integer NOT NULL DEFAULT 0 CHECK (price_ngn >= 0),
          created_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.platform_settings (
          key text PRIMARY KEY,
          value jsonb NOT NULL DEFAULT '{}'::jsonb,
          updated_at timestamptz DEFAULT now() NOT NULL
      )`,
      `CREATE TABLE IF NOT EXISTS public.audit_logs (
          id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
          actor_user_id uuid REFERENCES public.profiles(id),
          action text NOT NULL,
          target_type text NOT NULL,
          target_id uuid,
          details jsonb NOT NULL DEFAULT '{}'::jsonb,
          created_at timestamptz DEFAULT now() NOT NULL
      )`
    ];
    
    for (const tableSql of tables) {
      try {
        await client.query(tableSql);
        console.log('Table created OK');
      } catch (error) {
        console.error('Table creation error:', error.message);
      }
    }
    
    console.log('All tables processed');
  } catch (error) {
    console.error('Migration error:', error.message);
  } finally {
    await client.end();
  }
}

runMigration().catch(console.error);