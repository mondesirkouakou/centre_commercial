'use client'

import { motion } from 'framer-motion'
import { Apple, Shirt, Dumbbell, Pill } from 'lucide-react'

const services = [
  { Icon: Apple,    label: 'Alimentation',     bg: 'bg-orange-100', color: 'text-orange-500' },
  { Icon: Shirt,    label: 'Mode',             bg: 'bg-blue-100',   color: 'text-blue-500'   },
  { Icon: Dumbbell, label: 'Sport & Fitness',  bg: 'bg-purple-100', color: 'text-purple-500' },
  { Icon: Pill,     label: 'Santé & Bien-être', bg: 'bg-teal-100', color: 'text-teal-500'   },
]

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 border-t border-b border-gray-100 py-7">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-lg font-bold text-slate-800 text-center mb-6">Nos Services</h2>
        <div className="grid grid-cols-2 md:flex md:justify-center gap-6 sm:gap-10 md:gap-20">
          {services.map(({ Icon, label, bg, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ scale: 1.1 }}
              className="flex flex-col items-center gap-3 cursor-pointer p-4 rounded-3xl hover:bg-white hover:shadow-xl transition-all"
            >
              <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center shadow-inner`}>
                <Icon className={`w-8 h-8 ${color}`} aria-hidden="true" />
              </div>
              <span className="text-[13px] font-bold text-slate-700 text-center">
                {label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
