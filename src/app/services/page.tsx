import { redirect } from 'next/navigation';
import { SERVICES } from '@/lib/data';

export default function ServicesPage() {
  // Redirect to the first service by default
  if (SERVICES.length > 0) {
    redirect(`/services/${SERVICES[0].slug}`);
  }

  // Fallback if no services exist
  return (
    <div>
      <h1>Our Services</h1>
      <p>No services are currently available. Please check back later.</p>
    </div>
  );
}
