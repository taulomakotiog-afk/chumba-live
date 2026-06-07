'use client';

import Link from "next/link";
import { useRole } from "@/lib/RoleContext";

export default function NavbarClient() {
  const { role, setRole } = useRole();

  return (
    <nav className="flex items-center gap-2">
      <Link
        href="/feed"
        className="rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
      >
        Live Rooms
      </Link>
      <Link
        href="/booking"
        className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Book Viewing
      </Link>

      {role === 'user' && (
        <button
          onClick={() => setRole('broker')}
          className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 transition hover:bg-amber-100"
        >
          Become Broker
        </button>
      )}

      {role === 'broker' && (
        <>
          <Link
            href="/broker/post-room"
            className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-900 transition hover:bg-indigo-100"
          >
            Post Room
          </Link>
          <Link
            href="/broker/dashboard"
            className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            My Listings
          </Link>
        </>
      )}

      {role === 'admin' && (
        <>
          <Link
            href="/admin"
            className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-900 transition hover:bg-red-100"
          >
            Admin
          </Link>
          <Link
            href="/feed"
            className="rounded-full px-3 py-2 text-xs font-semibold text-slate-500 transition hover:text-slate-700"
          >
            Back to Feed
          </Link>
        </>
      )}

      <div className="ml-2 flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
        <span className={`h-2 w-2 rounded-full ${role === 'admin' ? 'bg-red-500' : role === 'broker' ? 'bg-amber-500' : 'bg-slate-400'}`}></span>
        {role === 'user' ? 'User' : role === 'broker' ? 'Broker' : 'Admin'}
      </div>
    </nav>
  );
}
