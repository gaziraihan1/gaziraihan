'use client';

import { Session } from 'next-auth';
import { SessionProvider } from 'next-auth/react';
import PrivateLayoutWrapper from './PrivateLayoutWrapper';

export default function AuthProvider({
  children,
  session,
}: {
  children: React.ReactNode;
  session: Session | null;
}) {
  return (
    <SessionProvider session={session}>
      <PrivateLayoutWrapper>
        {children}
      </PrivateLayoutWrapper>
    </SessionProvider>
  );
}