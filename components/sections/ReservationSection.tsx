'use client'

import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { sectors } from '@/lib/data'

const schema = z.object({
  nom:       z.string().min(2, 'Requis'),
  prenom:    z.string().min(2, 'Requis'),
  telephone: z.string().min(8, 'Invalide'),
  email:     z.email('Email invalide'),
  secteur:   z.string().min(1, 'Requis'),
  activite:  z.string().min(1, 'Requis'),
})
type FormData = z.infer<typeof schema>

const field =
  'w-full border border-gray-300 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition placeholder:text-gray-300'

export default function ReservationSection() {
  const [done, setDone] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const selectedSector = watch('secteur')
  const activities = sectors.find((s) => s.id === selectedSector)?.activities ?? []

  function onSubmit(data: FormData) {
    console.log('Réservation :', data)
    setDone(true)
  }

  return (
    <section id="reservation" className="bg-white py-10">
      <div className="max-w-7xl mx-auto px-6">        {/* 2-column: form (left) | images+text (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* ── FORM ── */}
          <div className="bg-gray-50/50 p-6 sm:p-10 rounded-[2.5rem] border border-gray-100">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Réservez Votre Stand</h2>
            <p className="text-slate-500 text-sm mb-8 italic">Complétez le formulaire pour être recontacté par nos conseillers.</p>

            {done ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center"
              >
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <p className="text-green-600 text-4xl">✓</p>
                </div>
                <p className="text-green-600 font-bold text-2xl mb-2">Demande envoyée !</p>
                <p className="text-slate-500 text-base">Nous vous contacterons sous 24h.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Nom */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 text-[13px]">Nom</label>
                    <input type="text" {...register('nom')} placeholder="Votre nom" className={field} />
                    {errors.nom && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.nom.message}</p>}
                  </div>

                  {/* Prénom */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 text-[13px]">Prénom</label>
                    <input type="text" {...register('prenom')} placeholder="Votre prénom" className={field} />
                    {errors.prenom && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.prenom.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Téléphone */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 text-[13px]">Téléphone</label>
                    <input type="tel" {...register('telephone')} placeholder="00 00 00 00 00" className={field} />
                    {errors.telephone && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.telephone.message}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 text-[13px]">Email</label>
                    <input type="email" {...register('email')} placeholder="exemple@mail.com" className={field} />
                    {errors.email && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.email.message}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Secteur */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 text-[13px]">Secteur</label>
                    <select {...register('secteur')} className={field}>
                      <option value="">Sélectionner</option>
                      {sectors.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                    {errors.secteur && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.secteur.message}</p>}
                  </div>

                  {/* Activité */}
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 ml-1 text-[13px]">Activité</label>
                    <select {...register('activite')} disabled={!selectedSector} className={field + ' disabled:opacity-40'}>
                      <option value="">Sélectionner</option>
                      {activities.map((a) => (
                        <option key={a.id} value={a.id}>{a.name}</option>
                      ))}
                    </select>
                    {errors.activite && <p className="text-red-500 text-xs mt-1.5 ml-1">{errors.activite.message}</p>}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white rounded-2xl py-4 font-bold text-base hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-200 transition-all active:scale-[0.98] mt-4"
                >
                  Réserver mon stand maintenant
                </button>
              </form>
            )}
          </div>

          {/* ── RIGHT: images + promo text ── */}
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-6">
              {/* Top image */}
              <div className="relative rounded-[2rem] overflow-hidden h-64 lg:h-52 shadow-2xl group">
                <Image
                  src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=700&h=400&fit=crop&q=80"
                  alt="Allées du centre commercial"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Bottom image */}
              <div className="relative rounded-[2rem] overflow-hidden h-64 lg:h-52 shadow-2xl group">
                <Image
                  src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=700&h=350&fit=crop&q=80"
                  alt="Intérieur du centre commercial"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>

            {/* Promo text */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-blue-500/20 transition-colors" />
              <p className="text-white font-extrabold text-xl sm:text-2xl leading-tight relative z-10">
                Rejoignez notre Centre<br className="hidden sm:block" /> Commercial et boostez<br className="hidden sm:block" /> votre activité !
              </p>
              <div className="mt-6 flex items-center gap-3 relative z-10">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-900 bg-slate-700 overflow-hidden">
                      <Image src={`https://i.pravatar.cc/100?u=${i}`} alt="User" width={32} height={32} />
                    </div>
                  ))}
                </div>
                <span className="text-slate-400 text-sm font-medium">+200 vendeurs satisfaits</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
