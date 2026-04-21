'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { sectors } from '@/lib/data'

export default function Sectors() {
  return (
    <section id="secteurs" className="bg-white py-5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {sectors.map((sector, i) => (
            <motion.div
              key={sector.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.04 }}
              className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 cursor-pointer"
            >
              <div className="relative h-28 md:h-32">
                <Image src={sector.image} alt={sector.name} fill className="object-cover" />
              </div>
              <div className="py-2.5 px-2 text-center">
                <p className="font-semibold text-slate-800 text-sm leading-tight">{sector.name}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
