export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-10-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

// Sanity project IDs may only contain a-z, 0-9 and dashes.
// If the env var is missing or still a placeholder, mark as not configured
// so the app can render with graceful fallback content instead of crashing.
export const isSanityConfigured = /^[a-z0-9-]+$/.test(rawProjectId);

export const projectId = isSanityConfigured ? rawProjectId : "placeholder";

export const readToken = process.env.SANITY_API_READ_TOKEN;
