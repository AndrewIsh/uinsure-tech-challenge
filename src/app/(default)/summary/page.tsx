import { Suspense } from 'react';
import Summary from '@/components/summary/Summary';

export default function Page() {
  return (
    <Suspense>
      <Summary />
    </Suspense>
  );
}
