'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Car, MapPin, Calendar, ChevronDown, Search, ArrowRight } from 'lucide-react';

const LOCATIONS = [
  'Abidjan - Cocody Les 2 Plateaux',
  'Abidjan - Plateau Centre-Ville',
  'Abidjan - Marcory Zone 4',
  'Aéroport Félix Houphouët-Boigny (FHB)',
  'Abidjan - Treichville',
  'Abidjan - Yopougon',
  'Abidjan - Riviera Golf',
  'Abidjan - Bingerville',
];

const CATEGORIES = [
  'Toutes',
  'Berline',
  'SUV',
  'Pick-up 4x4',
  'Van VIP',
  'Citadine',
];

export default function HeroSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [pickup, setPickup] = useState(searchParams.get('pickup') || '');
  const [startDate, setStartDate] = useState(searchParams.get('startDate') || '');
  const [endDate, setEndDate] = useState(searchParams.get('endDate') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'Toutes');
  const [showLocationList, setShowLocationList] = useState(false);

  // Set defaults to tomorrow / day after tomorrow
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 2);

  const formatDate = (d: Date) => d.toISOString().split('T')[0];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pickup || !startDate || !endDate) return;
    const params = new URLSearchParams();
    params.set('pickup', pickup);
    params.set('startDate', startDate);
    params.set('endDate', endDate);
    params.set('category', category);
    router.push(`/vehicles?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-slate-100">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div className="relative">
          <label className="block text-sm font-semibold text-slate-700 mb-2">Lieu de prise en charge <span className="text-sky-600">*</span></label>
          <div className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              value={pickup}
              onChange={(e) => { setPickup(e.target.value); setShowLocationList(true); }}
              onFocus={() => setShowLocationList(true)}
              placeholder="Où récupérer le véhicule ?"
              className="w-full pl-12 pr-10 py-3.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900 placeholder-slate-400"
              list="locations"
            />
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
            <datalist id="locations">
              {LOCATIONS.map(loc => <option key={loc} value={loc} />)}
            </datalist>
            {showLocationList && pickup.length < 2 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
                {LOCATIONS.map(loc => (
                  <button
                    type="button"
                    key={loc}
                    onClick={() => { setPickup(loc); setShowLocationList(false); }}
                    className="w-full px-4 py-3 text-left hover:bg-sky-50 text-slate-700 transition text-sm"
                  >
                    {loc}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Date de départ <span className="text-sky-600">*</span></label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="date"
              value={startDate || formatDate(tomorrow)}
              onChange={(e) => setStartDate(e.target.value)}
              min={formatDate(new Date())}
              className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Date de retour <span className="text-sky-600">*</span></label>
          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="date"
              value={endDate || formatDate(dayAfter)}
              onChange={(e) => setEndDate(e.target.value)}
              min={startDate || formatDate(tomorrow)}
              className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Catégorie</label>
          <div className="relative">
            <Car className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full pl-12 pr-10 py-3.5 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900 appearance-none"
            >
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full md:w-auto md:ml-auto block bg-sky-600 hover:bg-sky-700 text-white font-bold py-4 px-8 rounded-xl text-lg flex items-center justify-center gap-2 shadow-lg shadow-sky-500/30 transition-all hover:shadow-xl hover:shadow-sky-500/40"
      >
        <Search className="w-5 h-5" /> Rechercher les véhicules disponibles
        <ArrowRight className="w-5 h-5" />
      </button>
    </form>
  );
}