'use client'

import { useMemo, useSyncExternalStore } from 'react'
import { AGE_RATINGS, ME_ID, SEED_ARTISTS, SEED_ARTWORKS } from './seed'
import type { AgeRating, AppNotification, Artist, Artwork, Profile } from './types'

const STORAGE_KEY = 'hag-state-v1'

interface PersistedState {
  userArtworks: Artwork[]
  favorites: string[]
  profile: Profile
  notifications: AppNotification[]
}

const INITIAL_STATE: PersistedState = {
  userArtworks: [],
  favorites: [],
  profile: {
    name: 'Visitante',
    email: '',
    bio: '',
    maxRating: 'L',
    adultConfirmed: false,
  },
  notifications: [
    {
      id: 'welcome',
      title: 'Bem-vindo à Human Art Gallery',
      body: 'Explore obras 100% humanas, certificadas por curadoria e protegidas por classificação etária.',
      href: '/explorar',
      createdAt: '2026-06-01T12:00:00.000Z',
      read: false,
    },
  ],
}

let state: PersistedState = INITIAL_STATE
let hydrated = false
const listeners = new Set<() => void>()

function hydrate() {
  if (hydrated || typeof window === 'undefined') return
  hydrated = true
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const saved = JSON.parse(raw) as Partial<PersistedState>
      state = {
        ...INITIAL_STATE,
        ...saved,
        profile: { ...INITIAL_STATE.profile, ...saved.profile },
      }
    }
  } catch {
    state = INITIAL_STATE
  }
  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY || !event.newValue) return
    state = JSON.parse(event.newValue)
    listeners.forEach((l) => l())
  })
}

function setState(updater: (prev: PersistedState) => PersistedState) {
  state = updater(state)
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    throw new Error('Armazenamento do dispositivo cheio. Remova algumas obras enviadas e tente novamente.')
  } finally {
    listeners.forEach((l) => l())
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  hydrate()
  return state
}

function getServerSnapshot() {
  return INITIAL_STATE
}

function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
}

export function useAppState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

export function ratingIndex(rating: AgeRating) {
  return AGE_RATINGS.findIndex((r) => r.value === rating)
}

export function ratingShort(rating: AgeRating) {
  return AGE_RATINGS.find((r) => r.value === rating)?.short ?? rating
}

export function isAllowed(artwork: Artwork, maxRating: AgeRating) {
  return ratingIndex(artwork.ageRating) <= ratingIndex(maxRating)
}

export function useMeArtist(): Artist {
  const { profile } = useAppState()
  return useMemo(
    () => ({
      id: ME_ID,
      name: profile.name || 'Você',
      avatar: '',
      discipline: 'Artista independente',
      city: '',
      bio: profile.bio,
      verified: false,
    }),
    [profile.name, profile.bio],
  )
}

export function useArtists(): Artist[] {
  const me = useMeArtist()
  const { userArtworks } = useAppState()
  return useMemo(
    () => (userArtworks.some((a) => a.status === 'certificada') ? [...SEED_ARTISTS, me] : SEED_ARTISTS),
    [me, userArtworks],
  )
}

export function useArtist(id: string | undefined) {
  const artists = useArtists()
  const me = useMeArtist()
  if (id === ME_ID) return me
  return artists.find((a) => a.id === id)
}

export function useAllArtworks(): Artwork[] {
  const { userArtworks } = useAppState()
  return useMemo(() => [...userArtworks, ...SEED_ARTWORKS], [userArtworks])
}

/** Public, certified artworks filtered by the viewer's age protection. */
export function usePublicArtworks() {
  const all = useAllArtworks()
  const { profile } = useAppState()
  return useMemo(() => {
    const certified = all.filter((a) => a.status === 'certificada')
    const visible = certified.filter((a) => isAllowed(a, profile.maxRating))
    return { visible, hiddenCount: certified.length - visible.length }
  }, [all, profile.maxRating])
}

export function useArtwork(id: string | undefined) {
  const all = useAllArtworks()
  return all.find((a) => a.id === id)
}

export function useIsHydrated() {
  return useHydrated()
}

function pushNotification(prev: PersistedState, n: Omit<AppNotification, 'id' | 'createdAt' | 'read'>) {
  return [
    { ...n, id: crypto.randomUUID(), createdAt: new Date().toISOString(), read: false },
    ...prev.notifications,
  ].slice(0, 30)
}

export const actions = {
  toggleFavorite(id: string) {
    setState((prev) => ({
      ...prev,
      favorites: prev.favorites.includes(id)
        ? prev.favorites.filter((f) => f !== id)
        : [id, ...prev.favorites],
    }))
  },
  updateProfile(patch: Partial<Profile>) {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }))
  },
  submitArtwork(artwork: Artwork) {
    setState((prev) => ({
      ...prev,
      userArtworks: [artwork, ...prev.userArtworks],
      notifications: pushNotification(prev, {
        title: 'Obra recebida pela curadoria',
        body: `“${artwork.title}” está em análise. Você será avisado quando o certificado for emitido.`,
        href: '/painel',
      }),
    }))
  },
  reviewArtwork(id: string, approved: boolean) {
    setState((prev) => {
      const target = prev.userArtworks.find((a) => a.id === id)
      if (!target) return prev
      return {
        ...prev,
        userArtworks: prev.userArtworks.map((a) =>
          a.id === id
            ? {
                ...a,
                status: approved ? 'certificada' : 'recusada',
                certifiedAt: approved ? new Date().toISOString() : undefined,
              }
            : a,
        ),
        notifications: pushNotification(prev, approved
          ? {
              title: 'Certificado emitido',
              body: `“${target.title}” foi aprovada e recebeu o certificado ${target.certificateCode}.`,
              href: `/obra/${id}`,
            }
          : {
              title: 'Obra não aprovada',
              body: `“${target.title}” não reuniu evidências suficientes de autoria humana.`,
              href: '/painel',
            }),
      }
    })
  },
  deleteArtwork(id: string) {
    setState((prev) => ({
      ...prev,
      userArtworks: prev.userArtworks.filter((a) => a.id !== id),
      favorites: prev.favorites.filter((f) => f !== id),
    }))
  },
  markNotificationsRead() {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }))
  },
  resetAll() {
    setState(() => INITIAL_STATE)
  },
}
