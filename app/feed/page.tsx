'use client';

import { useState, useMemo } from 'react';
import RoomCard from "@/components/RoomCard";
import LocationFilter from "@/components/LocationFilter";
import SearchBar from "@/components/SearchBar";
import rooms from "@/data/rooms";

export default function FeedPage() {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRooms = useMemo(() => {
    let result = rooms;

    // Apply district filter
    if (selectedDistrict) {
      result = result.filter((room) => room.district === selectedDistrict);
    }

    // Apply area filter
    if (selectedArea) {
      result = result.filter((room) => room.area === selectedArea);
    }

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (room) =>
          room.title.toLowerCase().includes(query) ||
          room.area?.toLowerCase().includes(query) ||
          room.location.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedDistrict, selectedArea, searchQuery]);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-72px)] max-w-6xl flex-col gap-8 px-4 py-10 sm:px-6">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Live room feed</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Browse available rooms in Tanzania</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
              Discover current live room listings, check availability, and book a viewing directly from the feed.
            </p>
          </div>
        </div>
      </section>

      <SearchBar onSearch={setSearchQuery} />

      <LocationFilter
        onFilterChange={(district, area) => {
          setSelectedDistrict(district);
          setSelectedArea(area);
        }}
      />

      {filteredRooms.length > 0 ? (
        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </section>
      ) : (
        <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-sm font-semibold text-slate-600">No rooms found matching your filters.</p>
          <p className="mt-2 text-xs text-slate-500">Try adjusting your search or location preferences.</p>
        </div>
      )}
    </main>
  );
}
