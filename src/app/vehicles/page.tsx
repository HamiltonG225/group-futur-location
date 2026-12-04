import { PrismaClient } from '@prisma/client';
import { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VehicleCard from './VehicleCard';

const prisma = new PrismaClient();

export const metadata: Metadata = {
  title: 'Nos Véhicules | Group Futur Abidjan',
  description: 'Catalogue complet de nos véhicules à louer à Abidjan : SUV, Berlines, Pick-up 4x4, Vans VIP. Réservez en ligne au meilleur prix.',
};

export default async function VehiclesPage({
  searchParams,
}: {
  searchParams: Promise<{ pickup?: string; startDate?: string; endDate?: string; category?: string }>;
}) {
  const params = await searchParams;
  const { pickup, startDate, endDate, category } = params;

  const vehicles = await prisma.vehicle.findMany({
    where: {
      status: 'AVAILABLE',
      ...(category && category !== 'Toutes' ? { category } : {}),
    },
    orderBy: { dailyRate: 'asc' },
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Header */}
        <section className="bg-gradient-to-b from-sky-50 to-white py-12 lg:py-16 border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-2">
                  Notre flotte <span className="text-sky-600">disponible</span>
                </h1>
                <p className="text-slate-600 text-lg">
                  {vehicles.length} véhicule{vehicles.length > 1 ? 's' : ''} correspondant{vehicles.length > 1 ? 'ent' : ''} à vos critères
                </p>
              </div>
              {pickup && (
                <div className="flex flex-wrap items-center gap-3 bg-white/80 backdrop-blur rounded-xl px-4 py-3 border border-slate-100 text-sm">
                  <span className="text-slate-500">Prise en charge :</span>
                  <span className="font-semibold text-slate-900">{pickup}</span>
                  {startDate && (
                    <>
                      <span className="text-slate-500">Du</span>
                      <span className="font-medium text-slate-900">{new Date(startDate).toLocaleDateString('fr-FR')}</span>
                    </>
                  )}
                  {endDate && (
                    <>
                      <span className="text-slate-500">au</span>
                      <span className="font-medium text-slate-900">{new Date(endDate).toLocaleDateString('fr-FR')}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Catalog Grid */}
        <section className="py-12 lg:py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filters Sidebar + Grid */}
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Mobile Filter Toggle */}
              <button className="lg:hidden flex items-center justify-between bg-white p-4 rounded-xl border border-slate-200 font-semibold text-slate-900">
                <span>Filtres</span>
                <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>

              {/* Sidebar Filters */}
              <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
                <div className="bg-white rounded-2xl border border-slate-100 p-6 sticky top-24 space-y-6">
                  <h3 className="font-bold text-slate-900 text-lg">Filtrer par</h3>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Catégorie</label>
                    <select className="w-full p-3 border border-slate-200 rounded-xl bg-white focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900 text-sm">
                      <option value="Toutes">Toutes les catégories</option>
                      <option value="SUV">SUV</option>
                      <option value="Pick-up 4x4">Pick-up 4x4</option>
                      <option value="Van VIP">Van VIP</option>
                      <option value="Citadine">Citadine</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Transmission</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                        <span className="text-sm text-slate-700">Automatique</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                        <span className="text-sm text-slate-700">Manuelle</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Carburant</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                        <span className="text-sm text-slate-700">Essence</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                        <span className="text-sm text-slate-700">Diesel</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                        <span className="text-sm text-slate-700">Hybride</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Options</label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-sky-600 border-slate-300 rounded focus:ring-sky-500" />
                        <span className="text-sm text-slate-700">Avec chauffeur disponible</span>
                      </label>
                    </div>
                  </div>
                </div>
              </aside>

              {/* Vehicle Grid */}
              <div className="flex-1">
                {vehicles.length === 0 ? (
                  <div className="text-center py-16">
                    <svg className="w-16 h-16 mx-auto text-slate-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Aucun véhicule disponible</h3>
                    <p className="text-slate-500">Essayez de modifier vos filtres ou vos dates.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {vehicles.map((vehicle) => (
                      <VehicleCard key={vehicle.id} vehicle={vehicle} pickup={pickup} startDate={startDate} endDate={endDate} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
