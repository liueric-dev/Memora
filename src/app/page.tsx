'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to dev page for now since login/auth not implemented yet
    router.push('/dev');
  }, [router]);

  return null;
}
