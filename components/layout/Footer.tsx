import Link from 'next/link'
import { LayoutGrid, MapPin, Phone, Mail, Globe, Share2, MessageCircle, Rss } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <LayoutGrid className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-white font-bold text-sm leading-tight">Centre<br />Commercial</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              L'espace idéal pour vivre, s'habiller, se ressourcer en forme et se soigner. Tous vos besoins réunis en un seul lieu.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-2.5">
              {['Bienvenue', 'Nos Secteurs', 'Vendeurs', 'Succursales', 'Services', 'Réserver un Stand'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Secteurs */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Nos Espaces</h3>
            <ul className="space-y-2.5">
              {['Espace Vivrier', 'Espace Textile', 'Espace Fitness', 'Centre Médical', 'Espace Maison', 'Services Divers'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-slate-400 text-sm">123 Avenue du Commerce, Abidjan, Côte d'Ivoire</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <a href="tel:+22500000000" className="text-slate-400 hover:text-white text-sm transition-colors">
                  +225 00 00 00 00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <a href="mailto:contact@centrecommercial.ci" className="text-slate-400 hover:text-white text-sm transition-colors">
                  contact@centrecommercial.ci
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3 mt-5">
              {[
                { Icon: Globe, label: 'Site web' },
                { Icon: Share2, label: 'Partager' },
                { Icon: MessageCircle, label: 'Messagerie' },
                { Icon: Rss, label: 'Flux RSS' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Centre Commercial Multiservices. Tous droits réservés.
          </p>
          <div className="flex gap-5">
            <Link href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Mentions légales</Link>
            <Link href="#" className="text-slate-500 hover:text-white text-sm transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
