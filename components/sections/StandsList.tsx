'use client'

import Image from 'next/image'

import { sectors } from '@/lib/data'
import type { Stand } from '@/types'

function Badge({ status }: { status: Stand['status'] }) {
  const ok = status === 'Disponible'
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${
        ok ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-600'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${ok ? 'bg-green-500' : 'bg-orange-500'}`} aria-hidden="true" />
      {status}
    </span>
  )
}

export default function StandsList() {
  const activity = sectors[0].activities[0] // Fruits et Légumes

  return (
    <section id="stands" className="bg-white py-6">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Stands – {activity.name}</h2>

        <div className="grid gap-4">
          {activity.stands.map((stand) => (
            <div
              key={stand.id}
              className="flex flex-col sm:flex-row sm:items-center gap-4 bg-white rounded-2xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4 flex-1">
                {/* Stand thumbnail */}
                <div className="relative w-20 h-16 rounded-xl overflow-hidden shrink-0 shadow-sm">
                  <Image src={stand.image} alt={stand.name} fill className="object-cover" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-800 text-base md:text-sm">{stand.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-400">Statut :</span>
                    <Badge status={stand.status} />
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                disabled={stand.status === 'Réservé'}
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 bg-blue-600 text-white rounded-xl px-6 py-3 text-sm font-bold hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-600/10"
              >
                Réserver ce Stand
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
