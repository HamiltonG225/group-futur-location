'use client';

import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { formatFCFA, formatDateFr } from '@/lib/formatters';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Car, Users, Settings, Shield, Fuel, MapPin, Calendar, ChevronLeft, ChevronRight, X, Check, Sparkles, Truck, Key, CreditCard, Phone, Mail, AlertCircle, Info } from 'lucide-react';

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

export default function VehicleDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const vehicleId = params.id as string;

  const [vehicle, setVehicle] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [withDriver, setWithDriver] = useState(false);
  const [startDate, setStartDate] = useState(searchParams.get('startDate') || '');
  const [endDate, setEndDate] = useState(searchParams.get('endDate') || '');
  const [pickup, setPickup] = useState(searchParams.get('pickup') || 'Abidjan - Cocody Les 2 Plateaux');
  const [dropoff, setDropoff] = useState('Identique au lieu de prise en charge');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '+225',
    email: '',
    licenseNumber: '',
    notes: '',
    paymentMethod: 'ON_SITE',
  });
  const [submitting, setSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<any>(null);

  useEffect(() => {
    async function fetchVehicle() {
      try {
        const res = await fetch(`/api/vehicles/${vehicleId}`);
        if (!res.ok) throw new Error('Véhicule non trouvé');
        const data = await res.json();
        setVehicle(data);
      } catch (err) {
        setError('Impossible de charger le véhicule');
      } finally {
        setLoading(false);
      }
    }
    fetchVehicle();
  }, [vehicleId]);

  const calculateDays = () => {
    if (!startDate || !endDate) return 1;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
    return Math.max(1, diff);
  };

  const calculateTotal = () => {
    if (!vehicle) return 0;
    const days = calculateDays();
    const rate = withDriver ? vehicle.withDriverRate : vehicle.dailyRate;
    return days * rate;
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicle) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vehicleId: vehicle.id,
          startDate,
          endDate,
          customerName: formData.fullName,
          customerPhone: formData.phone,
          customerEmail: formData.email,
          pickupLocation: pickup,
          dropoffLocation: dropoff,
          withDriver,
          options: [],
          paymentMethod: formData.paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erreur lors de la réservation');

      setBookingResult(data);
      setBookingStep(3);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-sky-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center p-8">
          <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Véhicule non trouvé</h1>
          <p className="text-slate-500 mb-6">Ce véhicule n&apos;existe plus ou a été retiré du catalogue.</p>
          <a href="/vehicles" className="inline-flex items-center gap-2 bg-sky-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-sky-700 transition">
            <ChevronLeft className="w-4 h-4" /> Retour au catalogue
          </a>
        </div>
      </div>
    );
  }

  const days = calculateDays();
  const totalPrice = calculateTotal();
  const dailyRate = withDriver ? vehicle.withDriverRate : vehicle.dailyRate;
  const categoryColor = CATEGORY_COLORS[vehicle.category] || 'bg-slate-100 text-slate-700';
  const fuelColor = FUEL_COLORS[vehicle.fuelType] || 'bg-slate-100 text-slate-700';

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1">
        {/* Breadcrumb */}
        <nav className="bg-white border-b border-slate-100 px-4 py-4" aria-label="Fil d'Ariane">
          <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm">
            <a href="/" className="text-slate-500 hover:text-sky-600">Accueil</a>
            <ChevronRight className="w-4 h-4 text-slate-300" />
            <a href="/vehicles" className="text-slate-500 hover:text-sky-600">Véhicules</a>
            <ChevronRight className="w-4 h-4 text-slate-300" />
            <span className="text-slate-900 font-medium truncate max-w-xs">{vehicle.brand} {vehicle.model}</span>
          </div>
        </nav>

        {/* Vehicle Detail */}
        <section className="py-8 lg:py-12 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Gallery */}
              <div className="lg:col-span-2 space-y-4">
                {/* Main Image */}
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100">
                  <img
                    src={vehicle.imageUrl}
                    alt={`${vehicle.brand} ${vehicle.model}`}
                    className="w-full h-full object-cover"
                  />
                  {/* Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${categoryColor}`}>
                      {vehicle.category}
                    </span>
                    <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-sky-600 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Disponible
                    </span>
                  </div>
                  {/* Plate */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1.5 rounded-xl text-sm font-medium text-slate-700">
                    {vehicle.licensePlate}
                  </div>
                </div>

                {/* Thumbnails - using same image for now */}
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {[vehicle.imageUrl, vehicle.imageUrl, vehicle.imageUrl, vehicle.imageUrl].map((url, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`flex-shrink-0 w-24 h-16 rounded-xl overflow-hidden border-2 transition ${
                        activeImage === i ? 'border-sky-600' : 'border-transparent hover:border-slate-300'
                      }`}
                    >
                      <img src={url} alt={`Vue ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Booking Panel - Sticky */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 bg-white rounded-2xl border border-slate-100 p-6 shadow-lg">
                  <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-sky-600" />
                    Réserver ce véhicule
                  </h2>

                  {/* Quick Specs */}
                  <div className="grid grid-cols-3 gap-3 mb-4 p-4 bg-slate-50 rounded-xl">
                    <div className="text-center">
                      <Users className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                      <p className="text-xs text-slate-500">Places</p>
                      <p className="font-bold text-slate-900">{vehicle.seats}</p>
                    </div>
                    <div className="text-center">
                      <Settings className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                      <p className="text-xs text-slate-500">Boîte</p>
                      <p className="font-bold text-slate-900 text-xs">{vehicle.transmission}</p>
                    </div>
                    <div className="text-center">
                      <Shield className="w-5 h-5 text-slate-400 mx-auto mb-1" />
                      <p className="text-xs text-slate-500">Clim</p>
                      <p className="font-bold text-slate-900 text-xs">Oui</p>
                    </div>
                  </div>

                  {/* Date Pickers */}
                  <div className="space-y-3 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Date de départ <span className="text-sky-600">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">
                        Date de retour <span className="text-sky-600">*</span>
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                        <input
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          min={startDate || new Date().toISOString().split('T')[0]}
                          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900"
                        />
                      </div>
                    </div>
                  </div>

                  {/* With Driver Toggle */}
                  <label className="flex items-center justify-between p-3 bg-slate-50 rounded-xl cursor-pointer mb-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-sky-600" />
                      <div>
                        <p className="font-medium text-slate-900">Avec chauffeur</p>
                        <p className="text-xs text-slate-500">+15 000 FCFA / jour</p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={withDriver}
                      onChange={(e) => setWithDriver(e.target.checked)}
                      className="w-5 h-5 text-sky-600 border-slate-300 rounded focus:ring-sky-500"
                    />
                  </label>

                  {/* Price Breakdown */}
                  <div className="border-t border-slate-200 pt-4 mb-4 space-y-2 text-sm">
                    <div className="flex justify-between text-slate-600">
                      <span>{days} jour{days > 1 ? 's' : ''} × {formatFCFA(dailyRate)}</span>
                      <span className="font-medium text-slate-900">{formatFCFA(dailyRate * days)}</span>
                    </div>
                    {withDriver && (
                      <div className="flex justify-between text-slate-600">
                        <span>Supplément chauffeur ({days}j × 15 000)</span>
                        <span className="font-medium text-slate-900">{formatFCFA(15000 * days)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-slate-600 border-t border-slate-200 pt-2">
                      <span className="font-bold text-slate-900">Total estimé</span>
                      <span className="font-bold text-xl text-sky-600">{formatFCFA(totalPrice)}</span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={() => setShowBookingModal(true)}
                      disabled={!startDate || !endDate}
                      className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition shadow-md shadow-sky-500/20"
                    >
                      Continuer la réservation
                    </button>
                    <a
                      href={`https://wa.me/2250789131919?text=Bonjour Group Futur, je souhaite réserver le ${vehicle.brand} ${vehicle.model} (${vehicle.licensePlate}) pour ${days} jour(s).`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition"
                    >
                      <Phone className="w-5 h-5" /> WhatsApp rapide
                    </a>
                  </div>

                  {/* Trust badges */}
                  <div className="mt-6 pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-sky-600" /> Assurance incluse</div>
                    <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-sky-600" /> Livraison possible</div>
                    <div className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-sky-600" /> Paiement sur place / Mobile Money</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vehicle Details Tabs */}
        <section className="py-12 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Specs */}
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <Car className="w-6 h-6 text-sky-600" />
                    Fiche technique complète
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Marque', value: vehicle.brand, icon: Car },
                      { label: 'Modèle', value: vehicle.model, icon: Car },
                      { label: 'Année', value: vehicle.year.toString(), icon: Calendar },
                      { label: 'Catégorie', value: vehicle.category, icon: Car },
                      { label: 'Transmission', value: vehicle.transmission, icon: Settings },
                      { label: 'Carburant', value: vehicle.fuelType, icon: Fuel },
                      { label: 'Places', value: `${vehicle.seats} personnes`, icon: Users },
                      { label: 'Immatriculation', value: vehicle.licensePlate, icon: Key },
                    ].map((item, i) => (
                      <div key={i} className="bg-slate-50 rounded-xl p-4">
                        <div className="flex items-center gap-2 text-slate-500 text-sm mb-1">
                          <item.icon className="w-4 h-4" /> {item.label}
                        </div>
                        <p className="font-semibold text-slate-900">{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-sky-600" />
                    Équipements & Caractéristiques
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.split(',').map((f: string, i: number) => (
                      <span key={i} className="px-4 py-2 bg-sky-50 text-sky-700 rounded-xl text-sm font-medium border border-sky-100">
                        {f.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Conditions */}
                <div className="bg-sky-50 border border-sky-100 rounded-2xl p-6">
                  <h3 className="text-xl font-bold text-sky-800 mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Conditions de location
                  </h3>
                  <ul className="space-y-2 text-sm text-sky-700">
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> Âge minimum : 21 ans (25 ans pour SUV/4x4)</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> Permis B valide depuis 3 ans minimum</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> Caution selon catégorie (pré-autorisation CB)</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> Carburant : retour même niveau qu'au départ</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> Kilométrage illimité sur Abidjan & Grand-Abidjan</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 flex-shrink-0 mt-0.5" /> Annulation gratuite jusqu'à 24h avant le départ</li>
                  </ul>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                <div className="bg-white border border-slate-100 rounded-2xl p-6 sticky top-24">
                  <h4 className="font-bold text-slate-900 mb-4">Lieu de prise en charge</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <MapPin className="w-5 h-5 text-sky-600 mb-1" />
                      <p className="font-medium text-slate-900">{pickup}</p>
                      <p className="text-sm text-slate-500">Gratuit (agence principale)</p>
                    </div>
                    <button className="w-full text-left p-3 border border-slate-200 rounded-xl hover:bg-sky-50 hover:border-sky-200 transition text-sm">
                      <MapPin className="w-5 h-5 text-slate-400 inline-block mb-1" />
                      Changer le lieu (Aéroport FHB +5 000 FCFA)
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-slate-100 rounded-2xl p-6">
                  <h4 className="font-bold text-slate-900 mb-4">Paiement accepté</h4>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-sky-300 hover:bg-sky-50 transition">
                      <input type="radio" name="payment" defaultChecked className="text-sky-600" />
                      <div>
                        <p className="font-medium text-slate-900">Sur place (Espèces / Carte)</p>
                        <p className="text-sm text-slate-500">Paiement à la remise des clés</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-sky-300 hover:bg-sky-50 transition">
                      <input type="radio" name="payment" className="text-sky-600" />
                      <div>
                        <p className="font-medium text-slate-900">Mobile Money</p>
                        <p className="text-sm text-slate-500">Wave / Orange Money / MTN Money</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl cursor-pointer hover:border-sky-300 hover:bg-sky-50 transition">
                      <input type="radio" name="payment" className="text-sky-600" />
                      <div>
                        <p className="font-medium text-slate-900">Virement bancaire</p>
                        <p className="text-sm text-slate-500">Pour entreprises (facture à 30j)</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10 rounded-t-2xl">
              <h3 className="text-xl font-bold text-slate-900">Finaliser la réservation</h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step 1: Confirm Dates */}
            {bookingStep === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setBookingStep(2); }} className="p-6 space-y-5">
                <div className="text-center mb-4">
                  <div className="w-16 h-16 mx-auto bg-sky-100 rounded-full flex items-center justify-center mb-3">
                    <Calendar className="w-8 h-8 text-sky-600" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Confirmez vos dates</h4>
                  <p className="text-slate-500 text-sm mt-1">{vehicle.brand} {vehicle.model}</p>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-sky-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Départ</p>
                        <p className="font-medium text-slate-900">{formatDateFr(startDate)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-sky-100 rounded-xl flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-sky-600" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-500">Retour</p>
                        <p className="font-medium text-slate-900">{formatDateFr(endDate)}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-center pt-2 border-t border-slate-200">
                    <p className="text-sm text-slate-500">Durée totale</p>
                    <p className="text-2xl font-bold text-sky-600">{days} jour{days > 1 ? 's' : ''}</p>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 space-y-2 text-sm">
                  <div className="flex justify-between"><span>{days} jour(s) × {formatFCFA(dailyRate)}</span><span className="font-medium">{formatFCFA(dailyRate * days)}</span></div>
                  {withDriver && <div className="flex justify-between text-sky-600"><span>Supplément chauffeur</span><span>{formatFCFA(15000 * days)}</span></div>}
                  <div className="flex justify-between border-t border-slate-200 pt-2"><span className="font-bold">Total estimé</span><span className="font-bold text-xl text-sky-600">{formatFCFA(totalPrice)}</span></div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button type="button" onClick={() => setShowBookingModal(false)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition">
                    Retour
                  </button>
                  <button type="submit" className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl transition">
                    Continuer
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Customer Form */}
            {bookingStep === 2 && (
              <form onSubmit={handleSubmitBooking} className="p-6 space-y-5">
                <div className="text-center mb-4">
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-slate-600">1</span>
                    </div>
                    <div className="w-8 h-8 bg-sky-600 rounded-full flex items-center justify-center text-white font-bold">
                      2
                    </div>
                    <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-slate-600">3</span>
                    </div>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Vos informations</h4>
                  <p className="text-slate-500 text-sm mt-1">Nous ne partageons jamais vos données</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet *</label>
                    <input type="text" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                    <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone *</label>
                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Numéro de permis</label>
                    <input type="text" value={formData.licenseNumber} onChange={(e) => setFormData({...formData, licenseNumber: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Mode de paiement</label>
                  <select value={formData.paymentMethod} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent">
                    <option value="ON_SITE">Sur place (Espèces / Carte)</option>
                    <option value="MOBILE_MONEY">Mobile Money (Wave / Orange / MTN)</option>
                    <option value="BANK_TRANSFER">Virement bancaire</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Notes / Demandes spéciales</label>
                  <textarea value={formData.notes} onChange={(e) => setFormData({...formData, notes: e.target.value})} rows={3} className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent" placeholder="Ex: Livraison à l'hôtel, siège bébé, etc." />
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button type="button" onClick={() => setBookingStep(1)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition">
                    Retour
                  </button>
                  <button type="submit" disabled={submitting} className="flex-1 bg-sky-600 hover:bg-sky-700 disabled:bg-slate-300 text-white font-bold py-3 rounded-xl transition">
                    {submitting ? 'Traitement...' : 'Confirmer la réservation'}
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Confirmation */}
            {bookingStep === 3 && bookingResult && (
              <div className="p-6 space-y-4 text-center">
                <div className="w-20 h-20 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-10 h-10 text-emerald-600" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900">Réservation confirmée !</h4>
                <p className="text-slate-600">Votre réservation a été enregistrée avec succès.</p>

                <div className="bg-sky-50 border border-sky-100 rounded-xl p-4 text-left space-y-2">
                  <p className="font-bold text-sky-800">Numéro de réservation : <span className="font-mono text-lg">{bookingResult.bookingCode}</span></p>
                  <p className="text-sm text-sky-700">Véhicule : {vehicle.brand} {vehicle.model}</p>
                  <p className="text-sm text-sky-700">Dates : {formatDateFr(startDate)} → {formatDateFr(endDate)}</p>
                  <p className="text-sm text-sky-700">Total : {formatFCFA(totalPrice)}</p>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => router.push(`/bookings/${bookingResult.bookingCode}`)}
                    className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl transition"
                  >
                    Voir le reçu complet
                  </button>
                  <button
                    onClick={() => { setShowBookingModal(false); router.push('/vehicles'); }}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl transition"
                  >
                    Retour au catalogue
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
