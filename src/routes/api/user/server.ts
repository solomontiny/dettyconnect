import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getAuth } from "@/lib/auth";
import { getUserProfileByAuthId, getUserRolesByAuthId } from "@/lib/neon-queries";

async function getAuthUserId(): Promise<string | null> {
  const request = getRequest();
  if (!request?.headers) return null;

  const auth = await getAuth(request);
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) return null;

  return session.user.id;
}

export const getUserProfileFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAuthUserId();
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const profile = await getUserProfileByAuthId(userId);
    if (!profile) {
      throw new Error("Profile not found");
    }

    return profile;
  });

export const getUserRolesFn = createServerFn({ method: "GET" })
  .validator((_: void) => {})
  .handler(async () => {
    const userId = await getAuthUserId();
    if (!userId) {
      throw new Error("Unauthorized");
    }

    const roles = await getUserRolesByAuthId(userId);
    return { roles };
  });
