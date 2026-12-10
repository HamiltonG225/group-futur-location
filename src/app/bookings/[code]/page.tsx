'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { formatFCFA, formatDateFr } from '@/lib/formatters';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Car, MapPin, Calendar, Users, Settings, Shield, CreditCard, Phone, Mail, CheckCircle, AlertCircle, Download, Printer, KeyRound, ChevronLeft } from 'lucide-react';

export default function BookingConfirmationPage() {
  const params = useParams();
  const router = useRouter();
  const code = params.code as string;

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBooking() {
      try {
        const res = await fetch(`/api/bookings/${code}`);
        if (!res.ok) throw new Error('Réservation non trouvée');
        const data = await res.json();
        setBooking(data);
      } catch (err) {
        setError('Impossible de charger la réservation');
      } finally {
        setLoading(false);
      }
    }
    fetchBooking();
  }, [code]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-sky-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-8">
          <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Réservation non trouvée</h1>
          <p className="text-slate-500 mb-6">Cette réservation n&apos;existe pas ou a été annulée.</p>
          <a href="/vehicles" className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-sky-700 transition">
            <ChevronLeft className="w-4 h-4" /> Retour au catalogue
          </a>
        </div>
      </div>
    );
  }

  const vehicle = booking.vehicle;
  const days = Math.ceil(
    (new Date(booking.endDate).getTime() - new Date(booking.startDate).getTime()) / (1000 * 3600 * 24)
  );

  const STATUS_COLORS: Record<string, string> = {
    PENDING: 'bg-amber-100 text-amber-800',
    CONFIRMED: 'bg-sky-100 text-sky-800',
    ACTIVE: 'bg-emerald-100 text-emerald-800',
    COMPLETED: 'bg-slate-100 text-slate-800',
    CANCELLED: 'bg-rose-100 text-rose-800',
  };

  const statusColor = STATUS_COLORS[booking.status] || 'bg-slate-100 text-slate-800';
  const statusLabels: Record<string, string> = {
    PENDING: 'En attente de confirmation',
    CONFIRMED: 'Confirmée',
    ACTIVE: 'En cours de location',
    COMPLETED: 'Terminée',
    CANCELLED: 'Annulée',
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="w-20 h-20 mx-auto bg-sky-100 rounded-2xl flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10 text-sky-600" />
            </div>
            <h1 className="text-3xl font-black text-slate-900 mb-2">Réservation confirmée</h1>
            <p className="text-slate-600">Votre demande a été enregistrée avec succès</p>
          </div>

          {/* Booking Code Card */}
          <div className="bg-sky-600 rounded-2xl p-6 md:p-8 text-white mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-400/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sky-100 text-sm uppercase tracking-wider mb-1">Numéro de réservation</p>
                <p className="font-mono text-3xl md:text-4xl font-bold tracking-widest">{booking.bookingCode}</p>
              </div>
              <div className={`px-4 py-2 rounded-xl font-semibold ${statusColor.replace('100', '900').replace('800', '')} bg-white/20 backdrop-blur`}>
                {statusLabels[booking.status] || booking.status}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Vehicle Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Vehicle Card */}
              <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="relative aspect-video">
                  <img
                    src={vehicle.imageUrl}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-600 text-white">
                      {vehicle.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-slate-700">
                      {vehicle.transmission}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 text-slate-700">
                      {vehicle.fuelType}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm font-semibold text-sky-600 uppercase tracking-wider mb-1">{vehicle.brand}</p>
                      <h2 className="text-2xl font-bold text-slate-900">{vehicle.name}</h2>
                      <p className="text-slate-500">{vehicle.year} • {vehicle.licensePlate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-sky-600">{formatFCFA(booking.totalPrice)}</p>
                      <p className="text-sm text-slate-500">Total TTC</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Users className="w-5 h-5 text-slate-400" />
                      <span>{vehicle.seats} places</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Settings className="w-5 h-5 text-slate-400" />
                      <span>{vehicle.transmission}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Shield className="w-5 h-5 text-slate-400" />
                      <span>Climatisation</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      {booking.withDriver ? (
                        <>
                          <Users className="w-5 h-5 text-sky-500" />
                          <span className="text-sky-600 font-medium">Avec chauffeur</span>
                        </>
                      ) : (
                        <>
                          <KeyRound className="w-5 h-5 text-slate-400" />
                          <span>Sans chauffeur</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-sky-600" />
                    Dates de location
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Départ</p>
                          <p className="font-medium text-slate-900">{formatDateFr(booking.startDate)}</p>
                        </div>
                      </div>
                      <span className="text-sm text-slate-500">{new Date(booking.startDate).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                          <Calendar className="w-5 h-5 text-sky-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Retour</p>
                          <p className="font-medium text-slate-900">{formatDateFr(booking.endDate)}</p>
                        </div>
                      </div>
                      <span className="text-sm text-slate-500">{new Date(booking.endDate).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="text-center pt-2 border-t border-slate-100">
                      <p className="text-sm text-slate-500">Durée totale</p>
                      <p className="text-2xl font-bold text-sky-600">{days} jour{days > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-sky-600" />
                    Lieux
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                      <MapPin className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-slate-500">Prise en charge</p>
                        <p className="font-medium text-slate-900">{booking.pickupLocation}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                      <MapPin className="w-5 h-5 text-sky-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-slate-500">Retour</p>
                        <p className="font-medium text-slate-900">{booking.dropoffLocation}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-sky-600" />
                    Prix & Paiement
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-slate-600">{days} jour(s) × {formatFCFA(booking.withDriver ? vehicle.withDriverRate : vehicle.dailyRate)}</span><span className="font-medium text-slate-900">{formatFCFA((booking.withDriver ? vehicle.withDriverRate : vehicle.dailyRate) * days)}</span></div>
                    {booking.withDriver && (
                      <div className="flex justify-between text-sky-600"><span>Supplément chauffeur ({days}j × 15 000)</span><span className="font-medium">{formatFCFA(15000 * days)}</span></div>
                    )}
                    <div className="flex justify-between border-t border-slate-100 pt-2"><span className="font-bold text-slate-900">Total TTC</span><span className="font-bold text-xl text-sky-600">{formatFCFA(booking.totalPrice)}</span></div>
                    <div className="flex justify-between text-sm text-slate-500 pt-2 border-t border-slate-100"><span>Mode de paiement</span><span className="font-medium text-slate-900 capitalize">{booking.paymentMethod.toLowerCase().replace('_', ' ')}</span></div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Phone className="w-5 h-5 text-sky-600" />
                    Conducteur principal
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-slate-600">Nom</span><span className="font-medium text-slate-900">{booking.customerName}</span></div>
                    <div className="flex justify-between"><span className="text-slate-600">Téléphone</span><span className="font-medium text-slate-900">{booking.customerPhone}</span></div>
                    <div className="flex justify-between"><span className="text-slate-600">Email</span><span className="font-medium text-slate-900">{booking.customerEmail}</span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar Actions */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl border border-slate-100 p-6 sticky top-24">
                <h3 className="font-bold text-slate-900 mb-4">Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => window.print()}
                    className="w-full flex items-center justify-center gap-2 p-3 border border-slate-200 rounded-xl hover:bg-sky-50 hover:border-sky-200 transition text-slate-700 font-medium"
                  >
                    <Printer className="w-5 h-5" />
                    Imprimer le reçu
                  </button>
                  <a
                    href={`https://wa.me/2250789131919?text=Bonjour Group Futur, je confirme ma réservation ${booking.bookingCode} pour le ${vehicle.brand} ${vehicle.model}.`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center gap-2 p-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition font-medium"
                  >
                    <Phone className="w-5 h-5" />
                    Confirmer par WhatsApp
                  </a>
                  <button
                    className="w-full flex items-center justify-center gap-2 p-3 border border-slate-200 rounded-xl hover:bg-slate-50 transition text-slate-700 font-medium"
                  >
                    <Download className="w-5 h-5" />
                    Télécharger PDF
                  </button>
                </div>
              </div>

              <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6">
                <h4 className="font-bold text-sky-800 mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Prochaines étapes
                </h4>
                <ul className="space-y-2 text-sm text-sky-700">
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" /> Notre équipe vous contacte sous 30 min</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" /> Présentez votre permis et pièce d'identité</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" /> Signez le contrat à la remise des clés</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-emerald-600" /> Profitez de votre véhicule !</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
