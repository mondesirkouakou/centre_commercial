export type StandStatus = 'Disponible' | 'Réservé'

export interface Stand {
  id: string
  name: string
  description: string
  location: string
  status: StandStatus
  image: string
}

export interface Activity {
  id: string
  name: string
  icon: string
  image: string
  stands: Stand[]
}

export interface Sector {
  id: string
  name: string
  slug: string
  description: string
  icon: string
  image: string
  activities: Activity[]
}
