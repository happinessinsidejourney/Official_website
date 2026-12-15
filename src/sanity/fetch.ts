import { client } from "./client";
import { isSanityConfigured } from "./env";

// Returns `null` for singular queries (those containing `[0]`),
// and an empty array for list queries, when Sanity isn't configured
// — so pages can render their built-in fallback content.
function fallbackFor<T>(query: string): T {
  return (/\[0\]/.test(query) ? null : []) as unknown as T;
}

export async function sanityFetch<T>({
  query,
  params = {},
  tags = [],
  revalidate = 60,
}: {
  query: string;
  params?: Record<string, unknown>;
  tags?: string[];
  revalidate?: number | false;
}): Promise<T> {
  if (!isSanityConfigured || !client) return fallbackFor<T>(query);
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: revalidate === false ? undefined : revalidate, tags },
    });
  } catch (err) {
    console.error("[sanityFetch] query failed:", err);
    return fallbackFor<T>(query);
  }
}
