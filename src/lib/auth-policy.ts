export const DETTYCONNECT_WORKERS_DEV_URL = "https://dettyconnect.scotttinys.workers.dev";

export interface AuthRuntimePolicyEnv {
  NODE_ENV?: string | undefined;
  BETTER_AUTH_URL?: string | undefined;
  ALLOW_UNVERIFIED_WORKERS_DEV_TESTING?: string | undefined;
}

export function isWorkersDevTestingMode(
  env: AuthRuntimePolicyEnv,
  requestOrigin?: string,
): boolean {
  return (
    env.NODE_ENV === "production" &&
    env.ALLOW_UNVERIFIED_WORKERS_DEV_TESTING === "true" &&
    env.BETTER_AUTH_URL === DETTYCONNECT_WORKERS_DEV_URL &&
    (requestOrigin === undefined || requestOrigin === DETTYCONNECT_WORKERS_DEV_URL)
  );
}

export function requiresEmailVerification(
  env: AuthRuntimePolicyEnv,
  requestOrigin?: string,
): boolean {
  if (env.NODE_ENV !== "production") return false;
  return !isWorkersDevTestingMode(env, requestOrigin);
}
