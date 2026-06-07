'use client';

import Link from 'next/link';
import { useRole } from '@/lib/RoleContext';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getAllDistricts, getAreasByDistrict } from '@/data/locations';

export const dynamic = 'force-dynamic';

export default function BrokerPostRoomPage() {
  const { role, brokerId, brokerVerified } = useRole();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [districts, setDistricts] = useState<any[]>([]);
  const [areas, setAreas] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    district: '',
    area: '',
    price: '',
    description: '',
    details: '',
  });

  useEffect(() => {
    if (role !== 'broker') {
      router.push('/');
    } else {
      setDistricts(getAllDistricts());
    }
  }, [role, router]);

  useEffect(() => {
    if (formData.district) {
      setAreas(getAreasByDistrict(formData.district));
      setFormData((prev) => ({ ...prev, area: '' }));
    }
  }, [formData.district]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newRoom = {
      id: `broker-${Date.now()}`,
      title: formData.title,
      location: `${formData.area}, Dar es Salaam`,
      city: 'Dar es Salaam',
      district: formData.district,
      area: formData.area,
      price: formData.price,
      description: formData.description,
      details: formData.details.split(',').map((d) => d.trim()),
      status: brokerVerified ? 'approved' : 'pending',
      brokerId,
      brokerName: `Broker ${brokerId}`,
      brokerPhone: '+255 700 000 000',
      approvalStatus: brokerVerified ? 'approved' : 'pending',
    };

    // Save to localStorage
    const savedRooms = JSON.parse(localStorage.getItem(`broker-rooms-${brokerId}`) || '[]');
    savedRooms.push(newRoom);
    localStorage.setItem(`broker-rooms-${brokerId}`, JSON.stringify(savedRooms));

    setSubmitted(true);
    setTimeout(() => {
      router.push('/broker/dashboard');
    }, 2000);
  };

  if (role !== 'broker') {
    return null;
  }

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-2xl px-4 py-10 sm:px-6">
      <section className="space-y-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Post New Room</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Add Your Listing
            </h1>
            <p className="mt-3 text-sm text-slate-600">
              {brokerVerified
                ? 'Your listings will be published immediately.'
                : 'Your listings will be pending admin approval.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Room Title *</span>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Modern Studio in Sinza"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
                />
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Price (TZS/month) *</span>
                <input
                  type="text"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  placeholder="e.g., 150,000 TZS / mo"
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
                />
              </label>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">District *</span>
                <select
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  required
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
                >
                  <option value="">Select a district</option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Area *</span>
                <select
                  name="area"
                  value={formData.area}
                  onChange={handleChange}
                  required
                  disabled={!formData.district}
                  className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100 disabled:bg-slate-50"
                >
                  <option value="">Select an area</option>
                  {areas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Description *</span>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                placeholder="Describe your room..."
                rows={4}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-700">Amenities (comma-separated) *</span>
              <input
                type="text"
                name="details"
                value={formData.details}
                onChange={handleChange}
                required
                placeholder="e.g., 1 bedroom, WiFi included, Secure entry"
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-100"
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Post Room
            </button>
          </form>

          {submitted && (
            <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-900">
              ✓ Room posted successfully! Redirecting to your dashboard...
            </div>
          )}
        </div>

        <div className="flex justify-center">
          <Link
            href="/broker/dashboard"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Back to Dashboard
          </Link>
        </div>
      </section>
    </main>
  );
}
