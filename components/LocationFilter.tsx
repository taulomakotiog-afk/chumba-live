'use client';

import { useState } from 'react';
import { getAllDistricts, getAreasByDistrict } from '@/data/locations';

type LocationFilterProps = {
  onFilterChange: (district: string | null, area: string | null) => void;
};

export default function LocationFilter({ onFilterChange }: LocationFilterProps) {
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);
  const districts = getAllDistricts();
  const areas = selectedDistrict ? getAreasByDistrict(selectedDistrict) : [];

  const handleDistrictChange = (districtId: string) => {
    const newDistrict = selectedDistrict === districtId ? null : districtId;
    setSelectedDistrict(newDistrict);
    setSelectedArea(null);
    onFilterChange(newDistrict, null);
  };

  const handleAreaChange = (area: string) => {
    const newArea = selectedArea === area ? null : area;
    setSelectedArea(newArea);
    onFilterChange(selectedDistrict, newArea);
  };

  const handleClear = () => {
    setSelectedDistrict(null);
    setSelectedArea(null);
    onFilterChange(null, null);
  };

  return (
    <div className="space-y-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Filter by location</h3>
        {(selectedDistrict || selectedArea) && (
          <button
            onClick={handleClear}
            className="text-xs font-semibold text-slate-600 transition hover:text-slate-950"
          >
            Clear filters
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Districts</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {districts.map((district) => (
              <button
                key={district.id}
                onClick={() => handleDistrictChange(district.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                  selectedDistrict === district.id
                    ? 'bg-slate-950 text-white'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-900'
                }`}
              >
                {district.name}
              </button>
            ))}
          </div>
        </div>

        {areas.length > 0 && (
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Areas in {districts.find(d => d.id === selectedDistrict)?.name}</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {areas.map((area: string) => (
                <button
                  key={area}
                  onClick={() => handleAreaChange(area)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                    selectedArea === area
                      ? 'bg-indigo-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
