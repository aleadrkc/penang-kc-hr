'use client';

import { ReactNode, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase-client';

export function AuthGate({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setAuthenticated(Boolean(user));
      setReady(true);
      if (!user) {
        router.replace('/login');
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (!ready || !authenticated) {
    return (
      <div className="rounded-lg border bg-white p-6 text-sm text-slate-600">
        Checking login...
      </div>
    );
  }

  return <>{children}</>;
}
