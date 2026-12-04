'use client';

import Link from 'next/link';
import { Car, Users, Settings, ChevronDown, Shield, CheckCircle, MapPin, CalendarDays, Sparkles } from 'lucide-react';
import { formatFCFA } from '@/lib/formatters';

interface VehicleCardProps {
  vehicle: {
    id: string;
    name: string;
    brand: string;
    model: string;
    year: number;
    category: string;
    transmission: string;
    fuelType: string;
    seats: number;
    dailyRate: number;
    withDriverRate: number;
    imageUrl: string;
    features: string;
    status: string;
    licensePlate: string;
  };
  pickup?: string;
  startDate?: string;
  endDate?: string;
}

const CATEGORY_COLORS: Record<string, string> = {
  'SUV': 'bg-green-100 text-green-700',
  'Pick-up 4x4': 'bg-amber-100 text-amber-700',
  'Van VIP': 'bg-purple-100 text-purple-700',
  'Citadine': 'bg-blue-100 text-blue-700',
  'Berline': 'bg-slate-100 text-slate-700',
};

const FUEL_COLORS: Record<string, string> = {
  'Essence': 'bg-blue-100 text-blue-700',
  'Diesel': 'bg-amber-100 text-amber-700',
  'Hybride': 'bg-emerald-100 text-emerald-700',
  'Électrique': 'bg-green-100 text-green-700',
};

export default function VehicleCard({ vehicle, pickup, startDate, endDate }: VehicleCardProps) {
  const categoryColor = CATEGORY_COLORS[vehicle.category] || 'bg-slate-100 text-slate-700';
  const fuelColor = FUEL_COLORS[vehicle.fuelType] || 'bg-slate-100 text-slate-700';

  // Build booking URL with search params
  const bookingParams = new URLSearchParams();
  if (pickup) bookingParams.set('pickup', pickup);
  if (startDate) bookingParams.set('startDate', startDate);
  if (endDate) bookingParams.set('endDate', endDate);
  const bookingUrl = `/vehicles/${vehicle.id}${bookingParams.toString() ? '?' + bookingParams.toString() : ''}`;

  return (
    <Link href={bookingUrl} className="group block bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:border-sky-200 transition-all duration-300 h-full flex flex-col">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={vehicle.imageUrl}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 right-3 flex justify-between">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryColor}`}>
            {vehicle.category}
          </span>
          <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-sky-600 flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> Disponible
          </span>
        </div>

        {/* Favorite button */}
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-slate-500 hover:text-rose-500 hover:bg-white transition-all group-hover:opacity-100 opacity-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Driver badge */}
        <div className="absolute bottom-3 left-3 flex gap-2">
          <span className="bg-sky-600 text-white px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Users className="w-3 h-3" /> Chauffeur
          </span>
          <span className={fuelColor + ' px-2.5 py-1 rounded-full text-xs font-medium'}>
            {vehicle.fuelType}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider mb-1">
              {vehicle.brand}
            </p>
            <h3 className="font-bold text-lg text-slate-900 group-hover:text-sky-600 transition-colors">
              {vehicle.name}
            </h3>
            <p className="text-sm text-slate-500">{vehicle.year} • {vehicle.licensePlate}</p>
          </div>
        </div>

        {/* Key specs */}
        <div className="flex flex-wrap gap-3 mb-4 text-sm text-slate-600">
          <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl">
            <Users className="w-4 h-4 text-slate-400" /> {vehicle.seats} places
          </span>
          <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl">
            <Settings className="w-4 h-4 text-slate-400" /> {vehicle.transmission}
          </span>
          <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl">
            <Shield className="w-4 h-4 text-slate-400" /> Clim
          </span>
        </div>

        {/* Features preview */}
        <p className="text-xs text-slate-500 line-clamp-2 mb-4">{vehicle.features}</p>

        {/* Price & CTA */}
        <div className="mt-auto pt-4 border-t border-slate-100">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-2xl font-black text-sky-600">{formatFCFA(vehicle.dailyRate)}</span>
              <span className="text-sm text-slate-500 ml-1">/ jour</span>
            </div>
            <span className="text-xs text-slate-400">dès</span>
          </div>

          <Link
            href={bookingUrl}
            className="block w-full text-center bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl transition shadow-md shadow-sky-500/20"
            onClick={(e) => e.preventDefault()}
          >
            Choisir ce véhicule
          </Link>
        </div>
      </div>
    </Link>
  );
}
