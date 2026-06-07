import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-72px)] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6">
      <section className="overflow-hidden rounded-[2rem] bg-white/95 p-8 shadow-xl ring-1 ring-slate-200 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex rounded-full bg-amber-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-amber-800">
              Live rentals in Tanzania
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Chumba Live
            </h1>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Discover live room listings across Dar es Salaam. Browse time-sensitive rentals, view details, and book a viewing in one smooth experience.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/feed"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Enter Live Rooms
              </Link>
              <Link
                href="/booking"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-50"
              >
                Book Viewing
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[2rem] bg-slate-100 p-6 text-slate-900 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Featured live room</p>
              <h2 className="mt-4 text-xl font-semibold">Sinza studio with fast booking</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">A clean, modern room ready for immediate viewing and easy access to the city.</p>
            </div>
            <div className="rounded-[2rem] bg-slate-100 p-6 text-slate-900 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Why Chumba Live</p>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600">
                <li>Live-first feed for current room availability</li>
                <li>Simple booking flow for Tanzania renters</li>
                <li>Mobile-first design for fast browsing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
