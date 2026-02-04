'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { getFirebaseAuth } from '@/lib/firebase-client';

export function AuthStatus() {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setReady(true);
    });

    return () => unsubscribe();
  }, []);

  if (!ready) {
    return <span className="text-xs text-slate-500">Checking auth...</span>;
  }

  if (!user) {
    return (
      <Link className="text-sm text-slate-600 hover:text-slate-900" href="/login">
        Sign in
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-3 text-sm text-slate-600">
      <span>{user.email}</span>
      <button
        type="button"
        onClick={() => signOut(getFirebaseAuth())}
        className="rounded-md border px-2 py-1 text-xs"
      >
        Sign out
      </button>
    </div>
  );
}
