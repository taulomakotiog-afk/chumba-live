import Link from "next/link";

type Room = {
  id: string;
  title: string;
  location: string;
  price: string;
  description: string;
  details: string[];
  status: string;
  city?: string;
  district?: string;
  area?: string;
  ward?: string;
  brokerId?: string;
  brokerName?: string;
  brokerPhone?: string;
  brokerVerified?: boolean;
};

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-sky-500 via-cyan-500 to-indigo-500 text-white">
        <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold uppercase tracking-[0.35em] text-white/90">
          Live room preview
        </div>
        <span className="absolute left-4 top-4 inline-flex rounded-full bg-red-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
          LIVE now
        </span>
        {room.brokerId && (
          <span className={`absolute right-4 top-4 inline-flex rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white ${
            room.brokerVerified ? 'bg-emerald-600' : 'bg-amber-600'
          }`}>
            {room.brokerVerified ? '✓ Verified' : 'Broker'}
          </span>
        )}
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
          <span>{room.location}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700">{room.price}</span>
        </div>
        <h2 className="text-xl font-semibold text-slate-950">{room.title}</h2>
        <p className="text-sm leading-6 text-slate-600">{room.description}</p>
        <div className="flex flex-wrap gap-2">
          {room.details.map((feature) => (
            <span key={feature} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {feature}
            </span>
          ))}
        </div>
        {room.brokerName && (
          <div className="rounded-2xl bg-slate-50 px-3 py-2">
            <p className="text-xs font-semibold text-slate-700">Contact: {room.brokerName}</p>
          </div>
        )}
        <Link
          href={`/room/${room.id}`}
          className="inline-flex w-full items-center justify-center rounded-full bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
