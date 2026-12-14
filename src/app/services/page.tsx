'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Car, Shield, Clock, Truck, Users, MapPin, Phone, MessageSquare,
  CheckCircle, FileText, CreditCard, Sparkles, ArrowRight, HelpCircle
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState<'formules' | 'conditions' | 'paiement'>('formules');

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-gradient-to-b from-sky-600 to-sky-700 text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath d%3D%22M30 0L60 30L30 60L0 30Z%22 fill%3D%22%23ffffff%22 fill-opacity%3D%220.05%22/%3E%3C/svg%3E')] opacity-40" />
          <div className="max-w-4xl mx-auto relative z-10">
            <span className="inline-flex items-center gap-2 bg-sky-500/30 text-sky-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-sky-200" /> Group Futur • Abidjan Cocody, Danga
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              Services &amp; Conditions de Location
            </h1>
            <p className="text-sky-100 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Découvrez nos formules sur-mesure (avec ou sans chauffeur) et nos conditions claires et transparentes pour rouler en toute sérénité à Abidjan et partout en Côte d'Ivoire.
            </p>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
          <div className="bg-white rounded-2xl shadow-lg p-2 flex flex-wrap justify-center gap-2 border border-slate-100">
            <button
              onClick={() => setActiveTab('formules')}
              className={`flex-1 min-w-[200px] py-3 px-6 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'formules'
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Car className="w-5 h-5" /> Nos Formules &amp; Flotte
            </button>
            <button
              onClick={() => setActiveTab('conditions')}
              className={`flex-1 min-w-[200px] py-3 px-6 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'conditions'
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <FileText className="w-5 h-5" /> Conditions de Location
            </button>
            <button
              onClick={() => setActiveTab('paiement')}
              className={`flex-1 min-w-[200px] py-3 px-6 rounded-xl font-bold transition flex items-center justify-center gap-2 ${
                activeTab === 'paiement'
                  ? 'bg-sky-600 text-white shadow-md shadow-sky-500/20'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <CreditCard className="w-5 h-5" /> Moyens de Paiement
            </button>
          </div>
        </div>

        {/* Content Sections */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

          {/* TAB 1: FORMULES */}
          {(activeTab === 'formules') && (
            <div className="space-y-12 animate-fadeIn">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Des formules adaptées à chaque déplacement</h2>
                <p className="text-slate-600">Que ce soit pour une journée en ville, un transfert aéroport urgent ou un contrat longue durée pour entreprise, Group Futur vous offre le véhicule idéal.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Card 1 */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-6">
                      <Car className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Location sans chauffeur</h3>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      Prenez le volant en toute autonomie. Idéal pour vos rendez-vous d'affaires ou escapades personnelles à Abidjan et Grand-Abidjan.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-600 mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Véhicules récents &amp; climatisés</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Assurance tous risques incluse</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Kilométrage adapté</li>
                    </ul>
                  </div>
                  <Link
                    href="/vehicles"
                    className="w-full bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white py-3 rounded-xl font-bold text-center transition flex items-center justify-center gap-2"
                  >
                    Voir les véhicules <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-3xl p-8 border border-sky-300 shadow-md relative overflow-hidden flex flex-col justify-between">
                  <div className="absolute top-0 right-0 bg-sky-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-xl">
                    Populaire
                  </div>
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center mb-6 shadow-md shadow-sky-500/30">
                      <Users className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Location avec chauffeur</h3>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      Laissez-vous conduire par nos chauffeurs professionnels et courtois, experts des itinéraires d'Abidjan. Zéro stress, ponctualité garantie.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-600 mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Chauffeurs discrets &amp; formés</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Accueil VIP aéroport ou gare</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Parfait pour délégations &amp; mariages</li>
                    </ul>
                  </div>
                  <Link
                    href="/vehicles"
                    className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-bold text-center transition shadow-md shadow-sky-500/20 flex items-center justify-center gap-2"
                  >
                    Réserver avec chauffeur <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mb-6">
                      <Truck className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Transfert Aéroport &amp; Navette</h3>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                      Service de navette ponctuel depuis ou vers l'Aéroport International Félix Houphouët-Boigny (FHB). Suivi des vols en temps réel.
                    </p>
                    <ul className="space-y-2.5 text-sm text-slate-600 mb-6">
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Panonceau nominatif à l'arrivée</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Attente vol retardé sans frais</li>
                      <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0" /> Tarifs fixes transparents</li>
                    </ul>
                  </div>
                  <a
                    href="https://wa.me/2250789131919?text=Bonjour,%20je%20souhaite%20réserver%20un%20transfert%20aéroport."
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-sky-50 text-sky-700 hover:bg-sky-600 hover:text-white py-3 rounded-xl font-bold text-center transition flex items-center justify-center gap-2"
                  >
                    Réserver un transfert <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Fleet Categories Highlight */}
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 mt-12">
                <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Notre Flotte de Véhicules</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                    <div className="text-3xl mb-2">🚗</div>
                    <h4 className="font-bold text-slate-900 mb-1">Berlines Confort</h4>
                    <p className="text-slate-600 text-sm">Élégantes, économiques et idéales pour la ville.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                    <div className="text-3xl mb-2">🚙</div>
                    <h4 className="font-bold text-slate-900 mb-1">SUV Spacieux</h4>
                    <p className="text-slate-600 text-sm">Robustesse et confort pour tous vos trajets.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                    <div className="text-3xl mb-2">🚙</div>
                    <h4 className="font-bold text-slate-900 mb-1">4x4 Tout-Terrain</h4>
                    <p className="text-slate-600 text-sm">Puissance maximale pour pistes et longs trajets.</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center">
                    <div className="text-3xl mb-2">🚐</div>
                    <h4 className="font-bold text-slate-900 mb-1">Vans VIP &amp; Minibus</h4>
                    <p className="text-slate-600 text-sm">Capacité élargie pour familles et délégations.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CONDITIONS */}
          {(activeTab === 'conditions') && (
            <div className="space-y-12 animate-fadeIn max-w-4xl mx-auto">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Conditions Générales de Location</h2>
                <p className="text-slate-600">Transparence et simplicité : voici les prérequis et engagements pour louer chez Group Futur.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3 text-sky-600 font-bold text-lg">
                    <FileText className="w-6 h-6" /> Pièces Justificatives
                  </div>
                  <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span><strong>Permis de conduire valide</strong> (national ou international, en cours de validité depuis au moins 1 ou 2 ans selon les catégories).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span><strong>Pièce d'identité officielle</strong> (CNI, Passeport ou Carte consulaire).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span>Âge minimum requis : 21 ans (ou selon le modèle de véhicule).</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3 text-sky-600 font-bold text-lg">
                    <Shield className="w-6 h-6" /> Dépôt de Garantie &amp; Assurance
                  </div>
                  <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span><strong>Dépôt de garantie (Caution) :</strong> Requis au début de la location sans chauffeur (montant variable selon le standing du véhicule, restituable en fin de contrat).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span><strong>Assurance tous risques :</strong> Incluse dans le tarif de location (franchise applicable en cas de sinistre responsable).</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3 text-sky-600 font-bold text-lg">
                    <Car className="w-6 h-6" /> Carburant &amp; Kilométrage
                  </div>
                  <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span>Le véhicule est mis à disposition avec un niveau de carburant déterminé et doit être restitué avec le même niveau.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span>Forfaits kilométriques journaliers généreux adaptés à vos déplacements urbains et interurbains en Côte d'Ivoire.</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-4">
                  <div className="flex items-center gap-3 text-sky-600 font-bold text-lg">
                    <MapPin className="w-6 h-6" /> Livraison &amp; Restitution
                  </div>
                  <ul className="space-y-3 text-slate-600 text-sm leading-relaxed">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span><strong>Livraison express</strong> à Abidjan et Grand-Abidjan (Cocody, Plateau, Marcory, Yopougon, Aéroport FHB, etc.).</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-sky-600 flex-shrink-0 mt-1" />
                      <span>Possibilité de restitution sur un lieu différent sur accord préalable.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PAIEMENT */}
          {(activeTab === 'paiement') && (
            <div className="space-y-12 animate-fadeIn max-w-4xl mx-auto">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Moyens de Paiement Acceptés</h2>
                <p className="text-slate-600">Réglez votre location en toute sécurité grâce à nos solutions de paiement locales et internationales.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4 text-2xl font-black">
                    W
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Wave</h3>
                  <p className="text-slate-600 text-sm">Paiement instantané par mobile money sans frais cachés.</p>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
                  <div className="w-16 h-16 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-4 text-2xl font-black">
                    OM
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Orange Money</h3>
                  <p className="text-slate-600 text-sm">Le leader du mobile money en Côte d'Ivoire accepté.</p>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm text-center">
                  <div className="w-16 h-16 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center mx-auto mb-4 text-2xl font-black">
                    💵
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Espèces</h3>
                  <p className="text-slate-600 text-sm">Règlement en espèces (FCFA) lors de la livraison du véhicule.</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Call to Action Bar */}
        <section className="bg-slate-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Prêt à prendre la route avec Group Futur ?</h2>
            <p className="text-slate-300 mb-8 max-w-xl mx-auto">Parcourez notre catalogue ou contactez-nous directement sur WhatsApp pour une réponse immédiate.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/vehicles"
                className="bg-sky-600 hover:bg-sky-700 text-white px-8 py-4 rounded-xl font-bold transition shadow-lg shadow-sky-500/20"
              >
                Découvrir nos véhicules
              </Link>
              <a
                href="https://wa.me/2250789131919?text=Bonjour%20Group%20Futur,%20je%20souhaite%20louer%20un%20véhicule."
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-bold transition flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" /> WhatsApp Direct (+225 07 89 13 19 19)
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
