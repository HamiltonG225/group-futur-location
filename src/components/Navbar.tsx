'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Car, Phone, ShieldCheck, Menu, X, Search, KeyRound } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [trackCode, setTrackCode] = useState('');
  const [showTrackModal, setShowTrackModal] = useState(false);

  return (
    <>
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 flex justify-between items-center border-b border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center px-4">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-sky-400" /> +225 07 89 13 19 19</span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline text-slate-300">Abidjan - Cocody, Danga</span>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setShowTrackModal(true)}
              className="hover:text-sky-400 transition flex items-center gap-1 text-slate-300 hover:text-white"
            >
              <Search className="w-3.5 h-3.5 text-sky-400" /> Suivre ma réservation
            </button>
            {/* <Link href="/admin/login" className="flex items-center gap-1 hover:text-sky-400 transition text-slate-400 hover:text-white">
              <KeyRound className="w-3.5 h-3.5" /> Espace Admin
            </Link> */}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <Car className="w-6 h-6" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight text-slate-900">
                GROUP <span className="text-sky-600">FUTUR</span>
              </span>
              <span className="block text-[10px] font-medium tracking-widest text-slate-400 uppercase -mt-1">
                Location de Véhicules • Abidjan
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 font-medium text-slate-700">
            <Link href="/" className="hover:text-sky-600 transition">Accueil</Link>
            <Link href="/vehicles" className="hover:text-sky-600 transition">Nos Véhicules</Link>
            <Link href="/services" className="hover:text-sky-600 transition">Services & Conditions</Link>
            <Link href="/contact" className="hover:text-sky-600 transition">Contact</Link>
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://wa.me/2250789131919?text=Bonjour%20Group%20Futur,%20je%20souhaite%20des%20informations%20pour%20une%20location."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-semibold hover:bg-emerald-700 transition shadow-sm text-sm"
            >
              WhatsApp Direct
            </a>
            <Link
              href="/vehicles"
              className="inline-flex items-center gap-2 bg-sky-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-sky-700 transition shadow-md shadow-sky-500/20 text-sm"
            >
              Réserver un véhicule
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 rounded-lg hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3">
            <Link href="/" className="block py-2 font-medium text-slate-800" onClick={() => setMobileMenuOpen(false)}>Accueil</Link>
            <Link href="/vehicles" className="block py-2 font-medium text-slate-800" onClick={() => setMobileMenuOpen(false)}>Nos Véhicules</Link>
            <Link href="/services" className="block py-2 font-medium text-slate-800" onClick={() => setMobileMenuOpen(false)}>Services & Conditions</Link>
            <Link href="/contact" className="block py-2 font-medium text-slate-800" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            <button onClick={() => { setShowTrackModal(true); setMobileMenuOpen(false); }} className="block w-full text-left py-2 font-medium text-slate-800">Suivre ma réservation</button>
            <div className="pt-2 flex flex-col gap-2">
              <Link href="/vehicles" className="w-full text-center bg-sky-600 text-white py-3 rounded-xl font-bold">
                Réserver maintenant
              </Link>
              {/* <Link href="/admin/login" className="w-full text-center bg-slate-100 text-slate-700 py-2.5 rounded-xl font-medium text-sm">
                Accès Administrateur
              </Link> */}
            </div>
          </div>
        )}
      </header>

      {/* Track Booking Modal */}
      {showTrackModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setShowTrackModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Suivre ma réservation</h3>
            <p className="text-slate-500 text-sm mb-4">Saisissez votre code de réservation (ex: GF-2026-8492) :</p>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="GF-XXXX-XXXX"
                value={trackCode}
                onChange={(e) => setTrackCode(e.target.value.toUpperCase())}
                className="w-full p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none uppercase text-center font-mono text-lg font-bold"
              />
              <button
                onClick={() => {
                  if (trackCode.trim()) {
                    window.location.href = `/bookings/${trackCode.trim()}`;
                  }
                }}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-bold transition shadow-md shadow-sky-500/20"
              >
                Rechercher la réservation
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
