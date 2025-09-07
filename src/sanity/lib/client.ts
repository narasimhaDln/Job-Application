// src/sanity/lib/client.ts

import { createClient } from 'next-sanity';

// Access environment variables directly
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2023-08-01';

// Add a check to ensure the variables exist
if (!projectId || !dataset) {
  throw new Error('Missing NEXT_PUBLIC_SANITY_PROJECT_ID or NEXT_PUBLIC_SANITY_DATASET environment variables.');
}

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});