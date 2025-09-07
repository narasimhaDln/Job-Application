// Live content API is not available in next-sanity v5.x.
// Use the standard client.fetch for querying Sanity content.

import { client } from './client';

export const sanityFetch = async (
  query: string,
  params?: Record<string, unknown>,
) => {
  return client.fetch(query, params);
};
