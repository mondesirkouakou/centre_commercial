'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="accueil" className="relative h-72 sm:h-80 md:h-96 lg:h-[420px] overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=1400&h=600&fit=crop&q=80"
        alt="Intérieur d'un supermarché moderne"
        fill
        className="object-cover"
        preload
      />
      {/* dark overlay, stronger on the left where text sits */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/45 to-black/20" />

      <div className="absolute inset-0 flex flex-col justify-center pt-8 sm:pt-12 px-6 sm:px-10 md:px-16 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] mb-4"
        >
          Bienvenue au<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
            Centre Commercial
          </span>
          <br />Multiservices
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-white/90 text-sm sm:text-base md:text-lg lg:text-xl mb-8 leading-relaxed max-w-xl"
        >
          L'espace idéal pour vivre, s'habiller, se recentrer en forme et se soigner au cœur d'Abidjan.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            href="#secteurs"
            className="self-start bg-blue-600 text-white rounded-2xl px-8 py-4 text-base font-bold hover:bg-blue-700 hover:scale-105 transition-all shadow-xl shadow-blue-600/30 active:scale-95"
          >
            Découvrez Nos Secteurs
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
