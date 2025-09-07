import { Job, ApiJob, Filters, transformApiJobsToJobs } from '../types/job';

export const getJobs = async (
  page: number = 1,
  limit: number = 10,
  search?: string,
  filters?: Filters,
): Promise<{ jobs: Job[]; total: number }> => {
  const searchParams = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (search?.trim()) searchParams.append('search', search.trim());
  if (filters) {
    Object.entries(filters).forEach(([key, values]) => {
      if (Array.isArray(values) && values.length > 0) {
        values.forEach((value) => {
          searchParams.append(key, value);
        });
      }
    });
  }

  const finalUrl = `http://localhost:3000/api/jobs/pagination?${searchParams.toString()}`;
  const res = await fetch(finalUrl, { cache: 'no-store' });

  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const response = await res.json();
  const apiJobs: ApiJob[] = response.jobs || response.data || response || [];
  let total: number =
    response.pagination?.total ??
    response.total ??
    response.totalCount ??
    response.count ??
    0;

  if (total === 0 && apiJobs.length > 0) {
    total =
      page === 1 && apiJobs.length === limit
        ? apiJobs.length * 2
        : apiJobs.length;
  }

  return { jobs: transformApiJobsToJobs(apiJobs), total };
};
