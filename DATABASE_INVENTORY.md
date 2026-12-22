# DETTYCONNECT Database Inventory (preview-auth-test branch)

Generated from: dettyconnect_migration.sql and drizzle/schema.ts

## Tables (23 total)

### Better Auth Tables (4)

1. **user** - Better Auth user accounts
   - id (text, PK)
   - name (text, not null)
   - email (text, not null, unique)
   - email_verified (boolean, default false)
   - image (text, nullable)
   - created_at (timestamp, default now())
   - updated_at (timestamp, default now())

2. **session** - Better Auth sessions
   - id (text, PK)
   - expires_at (timestamp, not null)
   - token (text, not null, unique)
   - created_at (timestamp, default now())
   - updated_at (timestamp, default now())
   - ip_address (text, nullable)
   - user_agent (text, nullable)
   - user_id (text, not null, FK → user.id ON DELETE CASCADE)

3. **account** - Better Auth accounts (OAuth, email/password)
   - id (text, PK)
   - account_id (text, not null)
   - provider_id (text, not null)
   - user_id (text, not null, FK → user.id ON DELETE CASCADE)
   - access_token (text, nullable)
   - refresh_token (text, nullable)
   - id_token (text, nullable)
   - access_token_expires_at (timestamp, nullable)
   - refresh_token_expires_at (timestamp, nullable)
   - scope (text, nullable)
   - password (text, nullable) - scrypt hash from Better Auth
   - created_at (timestamp, default now())
   - updated_at (timestamp, default now())
   - UNIQUE(provider_id, account_id)

4. **verification** - Better Auth verification tokens
   - id (text, PK)
   - identifier (text, not null)
   - value (text, not null)
   - expires_at (timestamp, not null)
   - created_at (timestamp, default now())
   - updated_at (timestamp, default now())

### Marketplace Tables (19)

5. **profiles** - User profiles (extends Better Auth user)
   - id (uuid, PK, default gen_random_uuid())
   - full_name (text, not null, default '')
   - phone (text, nullable)
   - avatar_url (text, nullable)
   - updated_at (timestamptz, default now())

6. **user_roles** - User roles (customer, organizer, admin, staff)
   - id (uuid, PK, default gen_random_uuid())
   - user_id (uuid, not null, FK → profiles.id ON DELETE CASCADE)
   - role (app_role enum, not null, default 'customer')
   - created_at (timestamptz, default now())
   - UNIQUE(user_id, role)

7. **organizers** - Organizer applications
   - id (uuid, PK, default gen_random_uuid())
   - user_id (uuid, not null, unique, FK → profiles.id ON DELETE CASCADE)
   - business_name (text, not null)
   - contact_email (text, not null)
   - phone (text, nullable)
   - verification_status (organizer_verification enum, default 'pending')
   - updated_at (timestamptz, default now())

8. **events** - Events
   - id (uuid, PK, default gen_random_uuid())
   - organizer_id (uuid, not null, FK → organizers.id ON DELETE CASCADE)
   - name (text, not null)
   - slug (text, not null, unique)
   - description (text, not null, default '')
   - category (text, not null)
   - banner_url (text, nullable)
   - starts_at (timestamptz, not null)
   - ends_at (timestamptz, nullable)
   - venue (text, not null)
   - address (text, not null, default '')
   - city (text, not null, default 'Lagos')
   - status (event_status enum, default 'pending')
   - is_featured (boolean, default false)
   - updated_at (timestamptz, default now())

9. **ticket_types** - Ticket types for events
   - id (uuid, PK, default gen_random_uuid())
   - event_id (uuid, not null, FK → events.id ON DELETE CASCADE)
   - name (text, not null)
   - price_ngn (integer, not null, default 0, CHECK >= 0)
   - total_quantity (integer, not null, default 0, CHECK >= 0)
   - max_per_customer (integer, not null, default 5, CHECK > 0)
   - sales_start_at (timestamptz, nullable)
   - sales_end_at (timestamptz, nullable)
   - updated_at (timestamptz, default now())

10. **saved_events** - User saved events
    - user_id (uuid, not null, FK → profiles.id ON DELETE CASCADE)
    - event_id (uuid, not null, FK → events.id ON DELETE CASCADE)
    - created_at (timestamptz, default now())
    - PK(user_id, event_id)

11. **orders** - Orders
    - id (uuid, PK, default gen_random_uuid())
    - user_id (uuid, not null, FK → profiles.id ON DELETE CASCADE)
    - event_id (uuid, not null, FK → events.id)
    - quantity (integer, not null, CHECK > 0)
    - amount_ngn (integer, not null, CHECK >= 0)
    - transaction_reference (text, not null, unique)
    - payment_status (payment_status enum, default 'pending')
    - created_at (timestamptz, default now())
    - updated_at (timestamptz, default now())

12. **order_items** - Order line items
    - id (uuid, PK, default gen_random_uuid())
    - order_id (uuid, not null, FK → orders.id ON DELETE CASCADE)
    - ticket_type_id (uuid, not null, FK → ticket_types.id)
    - quantity (integer, not null, CHECK > 0)
    - unit_price_ngn (integer, not null, CHECK >= 0)
    - created_at (timestamptz, default now())

13. **payments** - Payment records
    - id (uuid, PK, default gen_random_uuid())
    - order_id (uuid, not null, unique, FK → orders.id ON DELETE CASCADE)
    - provider (text, not null, default 'paystack')
    - provider_reference (text, unique)
    - status (text, not null, default 'pending')
    - verified_at (timestamptz, nullable)
    - updated_at (timestamptz, default now())

14. **tickets** - Issued tickets
    - id (uuid, PK, default gen_random_uuid())
    - order_id (uuid, not null, FK → orders.id ON DELETE CASCADE)
    - user_id (uuid, not null, FK → profiles.id ON DELETE CASCADE)
    - event_id (uuid, not null, FK → events.id)
    - ticket_type_id (uuid, not null, FK → ticket_types.id ON DELETE CASCADE)
    - status (ticket_status enum, default 'pending_payment')
    - qr_code (text, not null, unique)
    - checked_in_at (timestamptz, nullable)
    - created_at (timestamptz, default now())
    - updated_at (timestamptz, default now())

15. **event_checkins** - Check-in records
    - id (uuid, PK, default gen_random_uuid())
    - ticket_id (uuid, not null, unique, FK → tickets.id)
    - event_id (uuid, not null, FK → events.id)
    - staff_user_id (uuid, nullable, FK → profiles.id)
    - checked_in_at (timestamptz, default now())
    - result (checkin_result enum, not null)

16. **featured_events** - Featured event promotions
    - id (uuid, PK, default gen_random_uuid())
    - event_id (uuid, not null, unique, FK → events.id ON DELETE CASCADE)
    - starts_at (timestamptz, not null)
    - ends_at (timestamptz, not null)
    - price_ngn (integer, not null, default 0, CHECK >= 0)
    - created_at (timestamptz, default now())

17. **platform_settings** - Platform configuration
    - key (text, PK)
    - value (jsonb, not null, default '{}')
    - updated_at (timestamptz, default now())

18. **audit_logs** - Audit trail
    - id (uuid, PK, default gen_random_uuid())
    - actor_user_id (uuid, nullable, FK → profiles.id)
    - action (text, not null)
    - target_type (text, not null)
    - target_id (uuid, nullable)
    - details (jsonb, not null, default '{}')
    - created_at (timestamptz, default now())

19. **user_profile_map** - Maps Better Auth user IDs to profile IDs
    - user_id (text, not null, unique, PK)
    - profile_id (uuid, not null, unique, FK → profiles.id ON DELETE CASCADE)
    - created_at (timestamptz, default now())
    - PK(user_id)

## Enums (7 total)

1. **app_role** - 'customer', 'organizer', 'admin', 'staff'
2. **event_status** - 'draft', 'pending', 'published', 'cancelled', 'rejected'
3. **payment_status** - 'pending', 'paid', 'failed', 'expired', 'refunded'
4. **ticket_status** - 'pending_payment', 'valid', 'used', 'cancelled'
5. **checkin_result** - 'valid', 'already_used', 'invalid'
6. **organizer_verification** - 'pending', 'verified', 'suspended'
7. **(No 7th enum - previous reports of 7 enums were incorrect; only 6 enums exist)**

## Functions (7 total)

1. **register_user_with_profile(p_email, p_password_hash, p_name, p_session_token, p_session_expires_at, p_verification_token, p_verification_expires_at)**
   - Returns: TABLE(user_id text, profile_id uuid, session_token text, verification_token text)
   - Creates user, account, session, verification, profile, user_roles in one atomic operation
   - NOTE: Does NOT insert into user_profile_map (BUG - should be fixed)

2. **verify_email_token(p_token)**
   - Returns: TABLE(success boolean, user_id text, email text)
   - Atomically verifies email token and marks user as verified

3. **reset_password_with_token(p_token, p_new_password_hash)**
   - Returns: TABLE(success boolean, user_id text)
   - Atomically resets password using verification token

4. **link_oauth_account(p_user_id, p_provider_id, p_account_id, p_access_token, p_refresh_token, p_id_token, p_access_token_expires_at, p_refresh_token_expires_at, p_scope)**
   - Returns: TABLE(success boolean, account_id text)
   - Links OAuth account to existing user

5. **create_order_with_inventory(p_user_id, p_event_id, p_ticket_type_id, p_quantity, p_transaction_reference)**
   - Returns: TABLE(success boolean, order_id uuid, message text, amount_ngn integer)
   - Creates order with inventory reservation (atomic)

6. **process_payment_atomic(p_order_id, p_provider_reference, p_provider)**
   - Returns: TABLE(success boolean, message text, tickets_issued integer)
   - Processes payment and issues tickets (atomic)

7. **has_role(p_user_id uuid, p_role app_role)**
   - Returns: boolean
   - Checks if user has specific role

## Indexes (15 total)

1. events_status_starts_at_idx ON events(status, starts_at)
2. events_organizer_id_idx ON events(organizer_id)
3. orders_user_id_created_at_idx ON orders(user_id, created_at DESC)
4. orders_event_id_idx ON orders(event_id)
5. ticket_types_event_id_idx ON ticket_types(event_id)
6. tickets_order_id_idx ON tickets(order_id)
7. tickets_user_id_idx ON tickets(user_id)
8. tickets_event_id_idx ON tickets(event_id)
9. tickets_qr_code_idx ON tickets(qr_code) UNIQUE
10. audit_logs_created_at_idx ON audit_logs(created_at DESC)
11. unique_user_role ON user_roles(user_id, role) UNIQUE
12. user.email UNIQUE (from table definition)
13. session.token UNIQUE (from table definition)
14. account.provider_id + account_id UNIQUE (from table definition)
15. user_profile_map.user_id PK (unique)
16. user_profile_map.profile_id UNIQUE

## Foreign Keys (21 total)

1. session.user_id → user.id (ON DELETE CASCADE)
2. account.user_id → user.id (ON DELETE CASCADE)
3. user_roles.user_id → profiles.id (ON DELETE CASCADE)
4. organizers.user_id → profiles.id (ON DELETE CASCADE)
5. events.organizer_id → organizers.id (ON DELETE CASCADE)
6. ticket_types.event_id → events.id (ON DELETE CASCADE)
7. saved_events.user_id → profiles.id (ON DELETE CASCADE)
8. saved_events.event_id → events.id (ON DELETE CASCADE)
9. orders.user_id → profiles.id (ON DELETE CASCADE)
10. orders.event_id → events.id
11. order_items.order_id → orders.id (ON DELETE CASCADE)
12. order_items.ticket_type_id → ticket_types.id
13. payments.order_id → orders.id (ON DELETE CASCADE)
14. tickets.order_id → orders.id (ON DELETE CASCADE)
15. tickets.user_id → profiles.id (ON DELETE CASCADE)
16. tickets.event_id → events.id
17. tickets.ticket_type_id → ticket_types.id (ON DELETE CASCADE)
18. event_checkins.ticket_id → tickets.id
19. event_checkins.event_id → events.id
20. event_checkins.staff_user_id → profiles.id
21. featured_events.event_id → events.id (ON DELETE CASCADE)
22. user_profile_map.profile_id → profiles.id (ON DELETE CASCADE)

## Triggers (0 total)

No triggers are defined in the migration. The handle_new_better_auth_user function is defined but not attached to any trigger.

## Discrepancies with Previous Reports

1. **Enum count**: Previous reports listed 6 enums; recovery reports listed 7. Actual count: 6 enums. The 7th was likely a miscount or included a non-existent enum.

2. **user_profile_map**: The register_user_with_profile function does not insert into user_profile_map, leaving the mapping incomplete. This is a bug that should be fixed.

3. **linkUserToProfile function**: Uses ON CONFLICT (user_id) DO UPDATE which could silently overwrite mappings. Should use DO NOTHING or check for existing profile_id conflicts.

4. **Missing indexes**: Some foreign key columns lack indexes (e.g., tickets.event_id, orders.event_id - though orders.event_id has index, tickets.event_id has index).

5. **reserved_quantity/sold_quantity**: The ticket_types table in migration doesn't include reserved_quantity and sold_quantity columns, but the create_order_with_inventory function references them. This will cause runtime errors.

## Recommendations

1. Fix register_user_with_profile to insert into user_profile_map
2. Add reserved_quantity and sold_quantity columns to ticket_types table
3. Fix linkUserToProfile to handle profile_id conflicts properly
4. Consider adding trigger for handle_new_better_auth_user or remove unused function
5. Add indexes for frequently queried foreign keys
