import React from 'react';
import { Heart, Mail, Phone, MapPin, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Effets de fond décoratifs */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full -translate-x-48 -translate-y-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full translate-x-48 translate-y-48"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-500/3 rounded-full -translate-x-32 -translate-y-32"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Section principale */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo et description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                EduManager
              </h3>
            </div>
            <p className="text-slate-300 leading-relaxed mb-6 max-w-md">
              Plateforme moderne de gestion scolaire qui simplifie l'administration des classes et le suivi des étudiants avec des outils intuitifs et performants.
            </p>
            
            {/* Statistiques */}
            <div className="flex flex-wrap gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400">500+</div>
                <div className="text-sm text-slate-400">Classes gérées</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-400">15K+</div>
                <div className="text-sm text-slate-400">Étudiants</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-400">200+</div>
                <div className="text-sm text-slate-400">Établissements</div>
              </div>
            </div>
          </div>

          {/* Liens rapides */}
          <div>
            <h4 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
              Liens rapides
            </h4>
            <ul className="space-y-4">
              {[
                { name: 'À propos', href: '#' },
                { name: 'Fonctionnalités', href: '#' },
                { name: 'Tarifs', href: '#' },
                { name: 'Documentation', href: '#' },
                { name: 'Support', href: '#' }
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 bg-slate-500 rounded-full group-hover:bg-blue-400 transition-colors"></span>
                    {link.name}
                    <ExternalLink size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <div className="w-1 h-6 bg-gradient-to-b from-purple-500 to-indigo-500 rounded-full"></div>
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Mail size={16} className="text-blue-400" />
                </div>
                <span>contact@edumanager.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                  <Phone size={16} className="text-green-400" />
                </div>
                <span>+213 555 0123</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                  <MapPin size={16} className="text-red-400" />
                </div>
                <span>Alger, Algérie</span>
              </div>
            </div>

            {/* Réseaux sociaux */}
            <div className="mt-6">
              <h5 className="text-sm font-semibold mb-3 text-slate-400">Suivez-nous</h5>
              <div className="flex gap-3">
                {[
                  { icon: Github, color: 'hover:bg-gray-700' },
                  { icon: Twitter, color: 'hover:bg-blue-600' },
                  { icon: Linkedin, color: 'hover:bg-blue-700' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-all duration-300 transform hover:scale-110 ${social.color}`}
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-slate-700/50">
          <div className="max-w-4xl mx-auto text-center">
            <h4 className="text-2xl font-bold mb-4">Restez informé des nouveautés</h4>
            <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
              Inscrivez-vous à notre newsletter pour recevoir les dernières mises à jour, fonctionnalités et conseils d'utilisation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Votre adresse email"
                className="flex-1 px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
                S'inscrire
              </button>
            </div>
          </div>
        </div>

        {/* Séparateur */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-8"></div>

        {/* Copyright et liens légaux */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-400">
            <span>&copy; 2024 EduManager.</span>
            <span>Développé avec</span>
            <Heart size={16} className="text-red-500 animate-pulse" />
            <span>à Alger</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-6 text-sm">
            {[
              'Politique de confidentialité',
              'Conditions d\'utilisation',
              'Mentions légales',
              'Cookies'
            ].map((link, index) => (
              <a
                key={index}
                href="#"
                className="text-slate-400 hover:text-white transition-colors duration-300 hover:underline"
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Badge de confiance */}
        <div className="text-center mt-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-full text-sm text-slate-400">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            Plateforme sécurisée et certifiée
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;