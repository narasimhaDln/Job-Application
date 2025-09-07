import { Suspense } from 'react';
import dynamic from 'next/dynamic';

// Loading component for Suspense fallback
const Loading = () => (
  <div className="flex items-center justify-center p-4">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
);

const DashboardContainer = dynamic(
  () => import('./_components/DashboardContainer'),
  {
    loading: Loading,
  },
);

export default function DashboardPage() {
  return (
    <Suspense fallback={<Loading />}>
      <DashboardContainer />
    </Suspense>
  );
}
