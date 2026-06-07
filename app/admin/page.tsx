'use client';

import Link from 'next/link';
import { useRole } from '@/lib/RoleContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export const dynamic = 'force-dynamic';

type Admin = {
  isAdmin: boolean;
};

// Hardcoded admin check for MVP
const isAdminUser = (role: string): boolean => {
  return role === 'admin';
};

export default function AdminPage() {
  const { role, setRole } = useRole();
  const router = useRouter();
  const [isAdmin, setIsAdmin] = useState(false);
  const [pendingRooms, setPendingRooms] = useState<any[]>([]);
  const [allRooms, setAllRooms] = useState<any[]>([]);
  const [brokers, setBrokers] = useState<any[]>([]);

  useEffect(() => {
    // For MVP: allow user to become admin via URL parameter or set admin role
    if (role !== 'admin') {
      // Allow switching to admin for demo purposes
      // In production, this would require authentication
      router.push('/');
    } else {
      setIsAdmin(true);
    }
  }, [role, router]);

  useEffect(() => {
    if (isAdmin) {
      // Get all broker-posted rooms from localStorage
      const brokerIds = new Set<string>();
      const rooms: any[] = [];

      // Scan localStorage for broker rooms
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('broker-rooms-')) {
          const brokerId = key.replace('broker-rooms-', '');
          brokerIds.add(brokerId);
          const brokerRooms = JSON.parse(localStorage.getItem(key) || '[]');
          rooms.push(...brokerRooms);
        }
      }

      // Set pending and all rooms
      setPendingRooms(rooms.filter((r) => r.status === 'pending' || r.approvalStatus === 'pending'));
      setAllRooms(rooms);

      // Set brokers list
      setBrokers(
        Array.from(brokerIds).map((id) => ({
          id,
          status: localStorage.getItem(`broker-verified-${id}`) === 'true' ? 'verified' : 'pending',
        }))
      );
    }
  }, [isAdmin]);

  const handleApproveRoom = (roomId: string) => {
    // Find and update the room
    const allBrokerRooms: any[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('broker-rooms-')) {
        const rooms = JSON.parse(localStorage.getItem(key) || '[]');
        allBrokerRooms.push(...rooms.map((r: any, idx: number) => ({ ...r, storageKey: key, index: idx })));
      }
    }

    const roomToApprove = allBrokerRooms.find((r) => r.id === roomId);
    if (roomToApprove) {
      roomToApprove.approvalStatus = 'approved';
      const rooms = JSON.parse(localStorage.getItem(roomToApprove.storageKey) || '[]');
      rooms[roomToApprove.index] = roomToApprove;
      localStorage.setItem(roomToApprove.storageKey, JSON.stringify(rooms));
      setPendingRooms((prev) => prev.filter((r) => r.id !== roomId));
    }
  };

  const handleRejectRoom = (roomId: string) => {
    // Similar to approve but set status to rejected
    const allBrokerRooms: any[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('broker-rooms-')) {
        const rooms = JSON.parse(localStorage.getItem(key) || '[]');
        allBrokerRooms.push(...rooms.map((r: any, idx: number) => ({ ...r, storageKey: key, index: idx })));
      }
    }

    const roomToReject = allBrokerRooms.find((r) => r.id === roomId);
    if (roomToReject) {
      const rooms = JSON.parse(localStorage.getItem(roomToReject.storageKey) || '[]');
      rooms.splice(roomToReject.index, 1);
      localStorage.setItem(roomToReject.storageKey, JSON.stringify(rooms));
      setPendingRooms((prev) => prev.filter((r) => r.id !== roomId));
    }
  };

  const handleVerifyBroker = (brokerId: string) => {
    localStorage.setItem(`broker-verified-${brokerId}`, 'true');
    setBrokers((prev) =>
      prev.map((b) => (b.id === brokerId ? { ...b, status: 'verified' } : b))
    );
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-6xl px-4 py-10 sm:px-6">
      <section className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Admin Dashboard</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Manage Listings & Brokers
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              Approve/reject broker listings and verify brokers.
            </p>
          </div>
        </div>

        {/* Pending Rooms Section */}
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">
            Pending Approvals ({pendingRooms.length})
          </h2>
          {pendingRooms.length > 0 ? (
            <div className="mt-6 space-y-4">
              {pendingRooms.map((room) => (
                <div key={room.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-950">{room.title}</h3>
                      <p className="text-xs text-slate-600">
                        Location: {room.area} • Price: {room.price}
                      </p>
                      {room.brokerName && (
                        <p className="text-xs text-slate-600">Broker: {room.brokerName}</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApproveRoom(room.id)}
                        className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleRejectRoom(room.id)}
                        className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-900 transition hover:bg-red-100"
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-600">No pending approvals.</p>
          )}
        </div>

        {/* Brokers Section */}
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-slate-950">
            Brokers ({brokers.length})
          </h2>
          {brokers.length > 0 ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {brokers.map((broker) => (
                <div key={broker.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-sm font-semibold text-slate-950">{broker.id}</p>
                      <p className="mt-2 text-xs text-slate-600">
                        Status:{' '}
                        <span
                          className={broker.status === 'verified' ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}
                        >
                          {broker.status}
                        </span>
                      </p>
                    </div>
                    {broker.status === 'pending' && (
                      <button
                        onClick={() => handleVerifyBroker(broker.id)}
                        className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-100 whitespace-nowrap"
                      >
                        Verify
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-600">No brokers yet.</p>
          )}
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
