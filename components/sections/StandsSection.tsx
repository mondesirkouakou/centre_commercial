'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { sectors } from '@/lib/data'
import type { Stand } from '@/types'

function StandBadge({ status }: { status: Stand['status'] }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
        status === 'Disponible'
          ? 'bg-green-100 text-green-700'
          : 'bg-orange-100 text-orange-600'
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${status === 'Disponible' ? 'bg-green-500' : 'bg-orange-500'}`}
        aria-hidden="true"
      />
      {status}
    </span>
  )
}

export default function StandsSection() {
  const vivrier = sectors[0]
  const [activeActivity, setActiveActivity] = useState(vivrier.activities[0].id)

  const activity = vivrier.activities.find((a) => a.id === activeActivity)!

  return (
    <section id="stands" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12">
          {/* Left: stands list */}
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">
              Stands – {vivrier.name}
            </h2>
            <p className="text-slate-500 text-sm mb-5">{vivrier.description}</p>

            {/* Activity tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {vivrier.activities.map((act) => (
                <button
                  key={act.id}
                  onClick={() => setActiveActivity(act.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    act.id === activeActivity
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600'
                  }`}
                >
                  {act.name}
                </button>
              ))}
            </div>

            {/* Stands list */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeActivity}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {activity.stands.map((stand) => (
                  <div
                    key={stand.id}
                    className="flex items-center gap-4 bg-gray-50 rounded-xl p-4 border border-gray-100"
                  >
                    <div className="relative w-16 h-14 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={stand.image}
                        alt={stand.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-slate-800 text-sm truncate">{stand.name}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400">Statut :</span>
                        <StandBadge status={stand.status} />
                      </div>
                    </div>
                    {stand.status === 'Disponible' && (
                      <button className="shrink-0 inline-flex items-center gap-1.5 bg-blue-600 text-white rounded-lg px-3 py-2 text-xs font-semibold hover:bg-blue-700 transition-colors">
                        Réserver ce Stand
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Espace Vivrier activities */}
          <EspaceVivrier />
        </div>
      </div>
    </section>
  )
}

function EspaceVivrier() {
  const vivrier = sectors[0]

  return (
    <div className="mt-10 lg:mt-0">
      <h2 className="text-2xl font-bold text-slate-800 mb-1">{vivrier.name}</h2>
      <p className="text-slate-500 text-sm mb-6">{vivrier.description}</p>

      <div className="grid grid-cols-2 gap-4">
        {vivrier.activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="relative h-28">
              <Image
                src={activity.image}
                alt={activity.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="font-semibold text-slate-800 text-sm mb-1">{activity.name}</h3>
              <p className="text-slate-400 text-xs line-clamp-2 mb-3">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod tempor incididunt.
              </p>
              <button className="w-full inline-flex items-center justify-between bg-blue-600 text-white rounded-lg px-3 py-2 text-xs font-semibold hover:bg-blue-700 transition-colors">
                Voir les Stands
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
