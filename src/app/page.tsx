'use client';

import { Suspense } from 'react';
import Link from 'next/link';
import { Car, Shield, Clock, Truck, Users, Sparkles, CheckCircle, ArrowRight, Search } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSearch from './HeroSearch';

const features = [
  { icon: Shield, title: 'Assurance Tous Risques', desc: 'Couverture complète incluse sur tous nos véhicules sans frais cachés.' },
  { icon: Truck, title: 'Livraison Aéroport/Hôtel', desc: 'Nous livrons votre véhicule où vous êtes : Aéroport FHB, Hôtel, Domicile.' },
  { icon: Clock, title: 'Disponible 24h/24 & 7j/7', desc: 'Réservation en ligne instantanée, assistance téléphonique permanente.' },
  { icon: Users, title: 'Chauffeurs Expérimentés', desc: 'Option chauffeur bilingue (FR/EN) connaissant parfaitement Abidjan.' },
];

const stats = [
  { value: '150+', label: 'Véhicules Premium' },
  { value: '5 000+', label: 'Clients Satisfaits' },
  { value: '98%', label: 'Taux Satisfaction' },
  { value: '24/7', label: 'Assistance Continue' },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-sky-50 via-white to-slate-50 pt-16 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath d%3D%22M30 0L60 30L30 60L0 30Z%22 fill%3D%22%230284c7%22 fill-opacity%3D%220.02%22/%3E%3C/svg%3E')] opacity-50" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 bg-sky-100 text-sky-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" /> Location Premium à Abidjan &amp; Grand-Abidjan
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight mb-6">
                Votre liberté de mouvement <br />
                <span className="text-sky-600">commence ici.</span>
              </h1>
              <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Flotte neuve &amp; entretenue • Berlines, SUV, 4x4 &amp; Vans VIP • Avec ou sans chauffeur
                <br />Paiement Mobile Money (Wave, Orange Money) ou Espèces • Livraison express
              </p>
            </div>

            {/* Search Form - wrapped in Suspense */}
            <Suspense fallback={<div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-6 md:p-8 border border-slate-100 animate-pulse space-y-4">
              <div className="h-12 bg-slate-100 rounded-xl"></div>
              <div className="h-12 bg-slate-100 rounded-xl"></div>
              <div className="h-12 bg-slate-100 rounded-xl"></div>
              <div className="h-12 bg-slate-100 rounded-xl"></div>
            </div>}>
              <HeroSearch />
            </Suspense>
          </div>
        </section>

        {/* Trust Badges / Stats */}
        <section className="py-16 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center">
                  <p className="text-4xl sm:text-5xl font-black text-sky-600">{stat.value}</p>
                  <p className="text-slate-600 mt-1 text-sm font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-slate-50" id="services">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Pourquoi choisir Group Futur ?</h2>
              <p className="text-slate-600 text-lg max-w-2xl mx-auto">Une expérience de location sans stress, transparente et adaptée à vos besoins en Côte d'Ivoire.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((f, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 hover:border-sky-200 hover:shadow-lg transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                    <f.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{f.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fleet Preview / CTA to Catalog */}
        <section className="py-20 bg-white" id="catalog">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Notre flotte disponible</h2>
                <p className="text-slate-600 mt-1">8 véhicules premium prêts à partir. Tous entretenus, assurés et géolocalisés.</p>
              </div>
              <Link
                href="/vehicles"
                className="inline-flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-xl font-bold transition shadow-md shadow-sky-500/20"
              >
                Voir tout le catalogue <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Quick preview - will be replaced by actual vehicles on /vehicles page */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Placeholder cards - real data on /vehicles page */}
              {[1,2,3,4].map((i) => (
                <div key={i} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl transition-shadow group">
                  <div className="aspect-video bg-slate-200 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                      <Car className="w-12 h-12" />
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-sky-600">
                      Disponible
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-sky-600 uppercase tracking-wider mb-1">SUV Premium</p>
                    <h3 className="font-bold text-slate-900 mb-2">Véhicule {i}</h3>
                    <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                      <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 5 places</span>
                      <span className="flex items-center gap-1"><Search className="w-4 h-4" /> Auto</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-black text-sky-600">45 000 FCFA/j</span>
                      <span className="text-sm text-slate-400">dès</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-slate-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-sky-600/10 to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-slate-700 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Prêt à réserver votre véhicule ?</h2>
              <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
                Choisissez votre modèle, vos dates et payez à la livraison ou par Mobile Money.
                Confirmation immédiate par SMS et Email.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/vehicles"
                  className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition shadow-lg shadow-sky-500/30"
                >
                  Réserver maintenant <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href="https://wa.me/2250789131919"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
                >
                  WhatsApp <span className="hidden sm:inline">+225 07 89 13 19 19</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
