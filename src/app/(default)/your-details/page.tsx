import { Suspense } from 'react';
import YourDetails from '@/components/forms/your-details';

export default function Page() {
  return (
    <Suspense>
      <YourDetails />
    </Suspense>
  );
}
