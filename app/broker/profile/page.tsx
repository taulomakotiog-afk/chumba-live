'use client';

import Link from 'next/link';
import { useRole } from '@/lib/RoleContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export const dynamic = 'force-dynamic';

export default function BrokerProfilePage() {
  const { role, setRole, brokerId, brokerVerified, setBrokerVerified } = useRole();
  const router = useRouter();

  useEffect(() => {
    if (role !== 'broker') {
      router.push('/');
    }
  }, [role, router]);

  if (role !== 'broker') {
    return null;
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-4xl px-4 py-10 sm:px-6">
      <section className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Broker Profile</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Welcome, Broker!
              </h1>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Broker ID</h2>
                <p className="mt-4 font-mono text-lg font-semibold text-slate-950">{brokerId}</p>
                <p className="mt-2 text-xs text-slate-600">This is your unique broker identifier. Use it when posting rooms.</p>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Verification Status</h2>
                <div className="mt-4 flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${brokerVerified ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                  <span className="font-semibold text-slate-950">
                    {brokerVerified ? 'Verified' : 'Pending Verification'}
                  </span>
                </div>
                <p className="mt-3 text-xs text-slate-600">
                  {brokerVerified 
                    ? 'Your broker account is verified. You can post rooms directly.' 
                    : 'Your account is pending admin verification. Admins will review your listings.'}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Quick Actions</h2>
              <div className="grid gap-3 md:grid-cols-2">
                <Link
                  href="/broker/post-room"
                  className="rounded-full border border-indigo-200 bg-indigo-50 px-6 py-4 text-center text-sm font-semibold text-indigo-900 transition hover:bg-indigo-100"
                >
                  Post New Room
                </Link>
                <Link
                  href="/broker/dashboard"
                  className="rounded-full border border-slate-200 bg-slate-100 px-6 py-4 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
                >
                  View My Listings
                </Link>
              </div>
            </div>

            {!brokerVerified && (
              <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6">
                <p className="text-sm text-amber-900">
                  <strong>Pending Verification:</strong> Your first listings will appear as "pending" on the admin dashboard. Once verified, they'll be published to the live feed.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-center">
          <Link
            href="/feed"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to Feed
          </Link>
        </div>
      </section>
    </main>
  );
}
