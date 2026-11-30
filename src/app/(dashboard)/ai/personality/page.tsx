'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AIPersonalityRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/ai/playground');
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        <p className="text-sm text-muted-foreground">Redirecting...</p>
      </div>
    </div>
  );
}
