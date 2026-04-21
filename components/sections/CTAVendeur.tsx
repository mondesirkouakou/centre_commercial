import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, TrendingUp, Shield, Headphones, Eye } from 'lucide-react'

const advantages = [
  { Icon: TrendingUp, title: 'Emplacement Stratégique', desc: 'Au cœur de la ville, une visibilité maximale pour votre commerce.' },
  { Icon: Shield, title: 'Sécurité Permanente', desc: 'Surveillance 24h/24 et 7j/7 pour votre tranquillité d\'esprit.' },
  { Icon: Headphones, title: 'Support Dédié', desc: 'Une équipe disponible pour vous accompagner au quotidien.' },
  { Icon: Eye, title: 'Visibilité Accrue', desc: 'Plus de 5 000 visiteurs quotidiens pour booster vos ventes.' },
]

export default function CTAVendeur() {
  return (
    <>
      {/* CTA Vendeur */}
      <section id="vendeurs" className="py-14 bg-slate-900 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 to-purple-900/40" aria-hidden="true" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block bg-blue-500/20 text-blue-300 text-xs font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
                Devenez vendeur
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-[1.1] mb-6">
                Développez votre<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  activité commerciale
                </span>
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                Rejoignez notre communauté de plus de 200 vendeurs et profitez d'une infrastructure de qualité, d'une clientèle fidèle et d'un support professionnel au quotidien.
              </p>
              <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                <Link
                  href="#reservation"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl px-8 py-4 font-bold text-base hover:opacity-90 hover:scale-105 transition-all shadow-xl shadow-blue-500/20 active:scale-95"
                >
                  Réserver maintenant
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
                <Link
                  href="#secteurs"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white rounded-2xl px-8 py-4 font-bold text-base hover:bg-white/10 transition-all active:scale-95 text-center"
                >
                  Voir les secteurs
                </Link>
              </div>
            </div>
            <div className="relative group">
              <div className="relative rounded-[2.5rem] overflow-hidden h-80 sm:h-96 shadow-2xl group-hover:shadow-blue-500/10 transition-shadow">
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80"
                  alt="Stands du centre commercial"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 sm:-left-10 bg-white rounded-[2rem] p-6 shadow-2xl border border-gray-100 animate-bounce-subtle">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-3xl font-black text-slate-900 leading-none">200+</div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Stands disponibles</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="succursales" className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">
              Pourquoi nous choisir ?
            </h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">
              Tout ce dont vous avez besoin pour réussir votre activité commerciale
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:border-blue-100 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <Icon className="w-6 h-6 text-blue-600" aria-hidden="true" />
                </div>
                <h3 className="font-semibold text-slate-800 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
