export type Category = 'pintura' | 'ilustracao' | 'escultura' | 'fotografia'

export type AgeRating = 'L' | '10' | '12' | '14' | '16' | '18'

export type ArtworkStatus = 'certificada' | 'em_analise' | 'recusada'

export interface Evidence {
  label: string
  kind: 'esboco' | 'processo' | 'video' | 'material' | 'outro'
}

export interface Artwork {
  id: string
  title: string
  artistId: string
  technique: string
  category: Category
  ageRating: AgeRating
  image: string
  year: number
  dimensions: string
  description: string
  certificateCode: string
  hash: string
  evidences: Evidence[]
  status: ArtworkStatus
  createdAt: string
  certifiedAt?: string
}

export interface Artist {
  id: string
  name: string
  avatar: string
  discipline: string
  city: string
  bio: string
  verified: boolean
}

export interface Profile {
  name: string
  email: string
  bio: string
  maxRating: AgeRating
  adultConfirmed: boolean
}

export interface AppNotification {
  id: string
  title: string
  body: string
  href?: string
  createdAt: string
  read: boolean
}
