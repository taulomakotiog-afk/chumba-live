import { notFound } from "next/navigation";
import Link from "next/link";
import rooms from "@/data/rooms";

export const dynamic = 'force-dynamic';

export default function RoomPage({ params }: { params: { id: string } }) {
  const room = rooms.find((item) => item.id === params.id);
  if (!room) {
    notFound();
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-5xl px-4 py-10 sm:px-6">
      <div className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Room details</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">{room.title}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{room.description}</p>
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-900">
              LIVE now
            </span>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-sky-500 via-cyan-500 to-indigo-500 p-8 text-white shadow-xl">
              <div className="aspect-[16/10] rounded-[1.75rem] bg-white/10 p-8 text-center text-sm font-semibold uppercase tracking-[0.28em] text-white/90">
                Video preview placeholder
              </div>
              <div className="mt-6 space-y-4 text-sm leading-7 text-white/90">
                <p>This room is available now as part of our live rental stream. See the full details and book your viewing instantly.</p>
                <p>Location: {room.location}</p>
                <p>Price: {room.price}</p>
              </div>
            </div>

            <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-slate-950">Quick facts</h2>
                <div className="grid gap-2 text-sm text-slate-600">
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span>Location</span>
                    <strong className="text-slate-900">{room.location}</strong>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span>Price</span>
                    <strong className="text-slate-900">{room.price}</strong>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                    <span>Status</span>
                    <strong className="text-emerald-700">Live</strong>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Highlights</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {room.details.map((detail) => (
                    <li key={detail} className="rounded-2xl bg-white px-4 py-3 shadow-sm">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                >
                  Book Viewing
                </Link>
                <Link href="/feed" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50">
                  Return to feed
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
