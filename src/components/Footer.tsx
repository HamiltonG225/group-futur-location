import Link from 'next/link';
import { Car, MapPin, Phone, Mail, ShieldCheck, Clock, Users, Truck, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-sky-600 to-sky-400 flex items-center justify-center text-white">
                <Car className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                GROUP <span className="text-sky-400">FUTUR</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Votre partenaire de confiance pour la location de véhicules
              à Abidjan. Flotte moderne, service premium, prix transparents.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-500 hover:text-sky-400 transition" aria-label="Facebook"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-sky-400 transition" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-sky-400 transition" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-slate-500 hover:text-sky-400 transition" aria-label="LinkedIn"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigation</h4>
            <nav className="space-y-3 text-sm">
              <Link href="/" className="block text-slate-400 hover:text-sky-300 transition">Accueil</Link>
              <Link href="/vehicles" className="block text-slate-400 hover:text-sky-300 transition">Nos Véhicules</Link>
              <Link href="/services" className="block text-slate-400 hover:text-sky-300 transition">Services & Conditions</Link>
              <Link href="/contact" className="block text-slate-400 hover:text-sky-300 transition">Contact & Agences</Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Nos Services</h4>
            <ul className="space-y-3 text-sm flex flex-col gap-3">
              <li className="flex items-center gap-2 text-slate-400"><ShieldCheck className="w-4 h-4 text-sky-500 flex-shrink-0" /> Assurance Tous Risques incluse</li>
              <li className="flex items-center gap-2 text-slate-400"><Clock className="w-4 h-4 text-sky-500 flex-shrink-0" /> Disponible 24h/24 & 7j/7</li>
              <li className="flex items-center gap-2 text-slate-400"><Truck className="w-4 h-4 text-sky-500 flex-shrink-0" /> Livraison Aéroport / Hôtel</li>
              <li className="flex items-center gap-2 text-slate-400"><Users className="w-4 h-4 text-sky-500 flex-shrink-0" /> Option Chauffeur Expérimenté</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact & Agences</h4>
            <address className="not-italic space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <span>Siège : Cocody Les 2 Plateaux, Abidjan</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <span>Agence : Aéroport FHB, Terminal Principal</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <a href="tel:+2250789131919" className="hover:text-sky-400 transition">+225 07 89 13 19 19</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-sky-400 flex-shrink-0" />
                <a href="mailto:groupfuturci@gmail.com" className="hover:text-sky-400 transition">groupfuturci@gmail.com</a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Group Futur. Tous droits réservés.
          </p>
          <p className="text-slate-500 text-sm mt-1 md:mt-0">
            Conçu par{' '}
            <a
              href="https://wa.me/2250708285402"
              className="text-sky-400 hover:text-sky-300 underline decoration-sky-400/50 transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lakpa Lionel — Consultant IT
            </a>
          </p>
          <div className="flex items-center gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-sky-400 transition">Mentions Légales</a>
            <span>·</span>
            <a href="#" className="hover:text-sky-400 transition">CGV / CGU</a>
            <span>·</span>
            <a href="#" className="hover:text-sky-400 transition">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
