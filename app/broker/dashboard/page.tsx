'use client';

import Link from 'next/link';
import { useRole } from '@/lib/RoleContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import rooms from '@/data/rooms';
import RoomCard from '@/components/RoomCard';

export const dynamic = 'force-dynamic';

export default function BrokerDashboardPage() {
  const { role, brokerId } = useRole();
  const router = useRouter();
  const [brokerListings, setBrokerListings] = useState<any[]>([]);

  useEffect(() => {
    if (role !== 'broker') {
      router.push('/');
    } else {
      // Get listings for this broker from localStorage
      const savedListings = localStorage.getItem(`broker-listings-${brokerId}`);
      const myRooms = savedListings ? JSON.parse(savedListings) : [];
      const roomsFromStorage = JSON.parse(localStorage.getItem(`broker-rooms-${brokerId}`) || '[]');
      setBrokerListings([...myRooms, ...roomsFromStorage]);
    }
  }, [role, router, brokerId]);

  if (role !== 'broker') {
    return null;
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-6xl px-4 py-10 sm:px-6">
      <section className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">My Listings</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Broker Dashboard
              </h1>
              <p className="mt-3 text-sm text-slate-600">
                Total listings: <strong>{brokerListings.length}</strong>
              </p>
            </div>
            <Link
              href="/broker/post-room"
              className="rounded-full border border-indigo-200 bg-indigo-50 px-6 py-3 text-sm font-semibold text-indigo-900 transition hover:bg-indigo-100"
            >
              Post New Room
            </Link>
          </div>
        </div>

        {brokerListings.length > 0 ? (
          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {brokerListings.map((room) => (
              <div key={room.id} className="relative">
                <RoomCard room={room} />
                <div className="absolute right-5 top-5 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-700 shadow-md">
                  {room.approvalStatus || 'pending'}
                </div>
              </div>
            ))}
          </section>
        ) : (
          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-12 text-center">
            <p className="text-sm font-semibold text-slate-600">No listings yet.</p>
            <p className="mt-2 text-xs text-slate-500">
              Click "Post New Room" to add your first listing.
            </p>
          </div>
        )}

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
