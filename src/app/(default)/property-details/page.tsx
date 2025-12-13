import { Suspense } from 'react';
import PropertyDetails from '@/components/forms/property-details';

export default function Page() {
  return (
    <Suspense>
      <PropertyDetails />;
    </Suspense>
  );
}
