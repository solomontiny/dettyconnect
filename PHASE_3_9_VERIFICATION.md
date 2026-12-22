# Phase 3.9 Verification Instructions

## Preview Deployment

- **Worker URL**: https://dettyconnect-auth-preview.scotttinys.workers.dev
- **Branch**: preview-auth-test (Neon project: steep-night-87997081)

## Required Cloudflare Dashboard Configuration

Go to Cloudflare Dashboard → Workers & Pages → dettyconnect-auth-preview → Settings → Variables → Add Secret:

| Secret Name          | Value                                                                                                                                             | Notes                            |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `BETTER_AUTH_SECRET` | `dev-secret-change-in-production`                                                                                                                 | Use strong random in production  |
| `BETTER_AUTH_URL`    | `https://dettyconnect-auth-preview.scotttinys.workers.dev`                                                                                        | Must match worker URL            |
| `DATABASE_URL`       | `postgresql://neondb_owner:npg_gFM2E0XWIDcb@ep-falling-snow-bbr7xrvp.c-15.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require` | Preview branch connection string |

## Browser Verification Steps

### 1. Health Check

```
GET https://dettyconnect-auth-preview.scotttinys.workers.dev
```

Expected: 200 OK with HTML page

### 2. Better Auth Endpoints

```
GET https://dettyconnect-auth-preview.scotttinys.workers.dev/api/auth/sign-up
GET https://dettyconnect-auth-preview.scotttinys.workers.dev/api/auth/sign-in
GET https://dettyconnect-auth-preview.scotttinys.workers.dev/api/auth/get-session
```

Expected: Better Auth handler responses (not 404)

### 3. Test Registration Flow

1. Open https://dettyconnect-auth-preview.scotttinys.workers.dev/signup
2. Fill form: email, password (min 8 chars), name
3. Submit
4. Check email for verification link (check Neon console logs if no email provider)
5. Click verification link
6. Try login at /login

### 4. Test Login Flow

1. Open https://dettyconnect-auth-preview.scotttinys.workers.dev/login
2. Use registered credentials
3. Submit
4. Should redirect to protected route or show session

### 5. Verify Database State

Check Neon preview branch tables:

- `user` - should have new user record
- `session` - should have active session
- `account` - should have email/password account
- `verification` - should have email verification record (before verify)

### 6. Test Server Functions

```javascript
// In browser console on deployed site
import { signUp, signIn, getSession } from "@/server/auth";

// Test signup
const result = await signUp({
  email: "test@example.com",
  password: "password123",
  name: "Test User",
});
console.log("Sign up:", result);

// Test login
const session = await signIn({ email: "test@example.com", password: "password123" });
console.log("Sign in:", session);

// Test get session
const current = await getSession();
console.log("Session:", current);
```

## Expected Results

| Test                              | Pass Criteria                                 |
| --------------------------------- | --------------------------------------------- |
| Worker loads                      | 200 OK, no 5xx errors                         |
| Auth endpoints respond            | Better Auth JSON responses                    |
| Registration creates user         | Row in `user` table                           |
| Registration creates account      | Row in `account` table (provider_id: "email") |
| Registration creates verification | Row in `verification` table                   |
| Login creates session             | Row in `session` table, cookie set            |
| Session persists                  | getSession returns user data                  |
| Email verification works          | user.email_verified = true                    |

## Troubleshooting

| Issue                       | Solution                                                                |
| --------------------------- | ----------------------------------------------------------------------- |
| Worker times out            | Check secrets are set in Cloudflare Dashboard                           |
| 500 errors                  | Check wrangler tail logs: `npx wrangler tail dettyconnect-auth-preview` |
| Database connection fails   | Verify DATABASE_URL secret matches preview branch                       |
| CORS errors                 | Check BETTER_AUTH_URL matches worker URL exactly                        |
| Better Auth not initialized | Check BETTER_AUTH_SECRET is set                                         |

## Logs

```bash
# View real-time logs
npx wrangler tail dettyconnect-auth-preview

# View deployment logs
npx wrangler deployments list dettyconnect-auth-preview
```

## Next Steps After Verification

1. Confirm all tests pass
2. Update production secrets with strong values
3. Plan Phase 4: Production migration strategy
4. Document rollback procedure
