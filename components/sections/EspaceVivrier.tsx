'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { sectors } from '@/lib/data'

export default function EspaceVivrier() {
  const vivrier = sectors[0]

  return (
    <section className="bg-white py-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <h2 className="text-2xl font-bold text-slate-800 mb-1">{vivrier.name}</h2>
        <p className="text-slate-500 text-sm mb-6">{vivrier.description}</p>

        {/* 4 activity cards in a single row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {vivrier.activities.map((activity, i) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.09 }}
              className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 flex flex-col"
            >
              {/* Activity image */}
              <div className="relative h-36 shrink-0">
                <Image src={activity.image} alt={activity.name} fill className="object-cover" />
              </div>

              {/* Card body */}
              <div className="p-3 flex flex-col flex-1">
                <p className="font-semibold text-slate-800 text-sm mb-1">{activity.name}</p>
                <p className="text-slate-400 text-xs leading-relaxed line-clamp-3 flex-1 mb-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt.
                </p>
                <button className="w-full bg-blue-600 text-white rounded-lg px-3 py-2 text-xs font-semibold hover:bg-blue-700 transition-colors">
                  Voir les Stands
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
