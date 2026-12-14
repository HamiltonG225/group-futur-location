'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send, CheckCircle, Sparkles, Building, Globe } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '', // phone or email
    subject: 'Location de véhicule',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    // Basic validation
    if (!formData.name || !formData.contact || !formData.message) {
      setErrorMsg('Veuillez remplir tous les champs obligatoires.');
      setIsSubmitting(false);
      return;
    }

    // Simulate sending / success response
    try {
      await new Promise((res) => setTimeout(res, 800));
      setSubmitted(true);
      setFormData({ name: '', contact: '', subject: 'Location de véhicule', message: '' });
    } catch (err) {
      setErrorMsg('Une erreur est survenue. Veuillez réessayer ou nous contacter par téléphone.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />

      <main className="flex-1">
        {/* Header Banner */}
        <section className="bg-gradient-to-b from-sky-600 to-sky-700 text-white py-16 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width%3D%2260%22 height%3D%2260%22 viewBox%3D%220 0 60 60%22 xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath d%3D%22M30 0L60 30L30 60L0 30Z%22 fill%3D%22%23ffffff%22 fill-opacity%3D%220.05%22/%3E%3C/svg%3E')] opacity-40" />
          <div className="max-w-4xl mx-auto relative z-10">
            <span className="inline-flex items-center gap-2 bg-sky-500/30 text-sky-100 px-4 py-1.5 rounded-full text-sm font-semibold mb-4 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-sky-200" /> Abidjan - Cocody, Danga
            </span>
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
              Contactez Group Futur
            </h1>
            <p className="text-sky-100 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed">
              Une question, un besoin de réservation spécifique ou un partenariat ? Notre équipe est à votre écoute 24h/24 et 7j/7.
            </p>
          </div>
        </section>

        {/* Contact Info & Form Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Column 1 & 2: Coordonnées & Infos */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Nos Coordonnées</h2>

                <div className="space-y-4 text-slate-600">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Adresse principale</h3>
                      <p className="text-sm">Abidjan - Cocody, Danga<br />Côte d'Ivoire</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Téléphone / WhatsApp</h3>
                      <p className="text-sm">
                        <a href="tel:+2250789131919" className="text-sky-600 hover:underline font-bold">
                          +225 07 89 13 19 19
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Email</h3>
                      <p className="text-sm">
                        <a href="mailto:groupfuturci@gmail.com" className="text-sky-600 hover:underline">
                          groupfuturci@gmail.com
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 mb-1">Disponibilité</h3>
                      <p className="text-sm">Ouvert 7j/7 - 24h/24<br />Assistance continue</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href="https://wa.me/2250789131919?text=Bonjour%20Group%20Futur,%20je%20souhaite%20vous%20contacter."
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 px-6 rounded-xl font-bold transition shadow-md flex items-center justify-center gap-2 text-center"
                  >
                    <MessageSquare className="w-5 h-5" /> Discuter sur WhatsApp
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-tr from-sky-900 to-slate-900 text-white rounded-3xl p-8 shadow-md">
                <h3 className="text-xl font-bold mb-2">Besoin d'un véhicule immédiatement ?</h3>
                <p className="text-slate-300 text-sm mb-6">Réservez en quelques clics ou appelez directement notre service client.</p>
                <Link
                  href="/vehicles"
                  className="block w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-bold text-center transition shadow-md shadow-sky-500/20"
                >
                  Voir le catalogue en ligne
                </Link>
              </div>
            </div>

            {/* Column 3: Formulaire de Contact */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Envoyez-nous un message</h2>
                <p className="text-slate-600 text-sm mb-8">Remplissez le formulaire ci-dessous, notre équipe vous répondra dans les plus brefs délais.</p>

                {submitted ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-4 animate-fadeIn">
                    <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-emerald-900">Message envoyé avec succès !</h3>
                    <p className="text-emerald-700 max-w-md mx-auto">
                      Merci pour votre message. Un conseiller de Group Futur à Abidjan vous contactera très rapidement par téléphone ou email.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl font-semibold transition"
                    >
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {errorMsg && (
                      <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-sm">
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Nom complet <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: Jean Kouassi"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-slate-900"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                          Téléphone ou Email <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Ex: +225 0700000000 ou email@domain.com"
                          value={formData.contact}
                          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                          className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Sujet de votre demande
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-slate-900 bg-white"
                      >
                        <option value="Location de véhicule">Location de véhicule (Berline, SUV, 4x4, Van)</option>
                        <option value="Location avec chauffeur">Location avec chauffeur</option>
                        <option value="Transfert aéroport">Transfert aéroport FHB</option>
                        <option value="Contrat entreprise / Longue durée">Contrat entreprise / Longue durée</option>
                        <option value="Autre demande">Autre demande</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Votre message <span className="text-rose-500">*</span>
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Précisez vos dates, le type de véhicule souhaité ou vos questions..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none text-slate-900"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-sky-600 hover:bg-sky-700 text-white py-4 rounded-xl font-bold transition shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 text-lg disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <span>Envoi en cours...</span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" /> Envoyer le message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
