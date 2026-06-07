import BookingForm from "@/components/BookingForm";

export default function BookingPage() {
  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-3xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Book a viewing</p>
          <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Secure your room tour</h1>
          <p className="max-w-2xl text-sm leading-7 text-slate-600">
            Fill in your details and preferred viewing time. This demo form shows the booking flow for Chumba Live.
          </p>
        </div>
        <div className="mt-10">
          <BookingForm />
        </div>
      </div>
    </main>
  );
}
