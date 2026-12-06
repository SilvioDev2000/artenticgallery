'use client'

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { InstallGuideDialog } from './install-guide-dialog'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

type Platform = 'ios' | 'android' | 'desktop'

interface InstallContextValue {
  isInstalled: boolean
  canPromptNatively: boolean
  platform: Platform
  install: () => Promise<void>
}

const InstallContext = createContext<InstallContextValue | null>(null)

function detectPlatform(): Platform {
  if (typeof navigator === 'undefined') return 'desktop'
  const ua = navigator.userAgent
  if (/iphone|ipad|ipod/i.test(ua) || (ua.includes('Mac') && 'ontouchend' in document)) return 'ios'
  if (/android/i.test(ua)) return 'android'
  return 'desktop'
}

export function InstallProvider({ children }: { children: ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [platform, setPlatform] = useState<Platform>('desktop')
  const [guideOpen, setGuideOpen] = useState(false)

  useEffect(() => {
    setPlatform(detectPlatform())
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    setIsInstalled(standalone)

    const onPrompt = (e: Event) => {
      e.preventDefault()
      setDeferred(e as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setIsInstalled(true)
      setDeferred(null)
      setGuideOpen(false)
    }
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {})
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = useCallback(async () => {
    if (deferred) {
      await deferred.prompt()
      const { outcome } = await deferred.userChoice
      if (outcome === 'accepted') setIsInstalled(true)
      setDeferred(null)
      return
    }
    setGuideOpen(true)
  }, [deferred])

  return (
    <InstallContext.Provider value={{ isInstalled, canPromptNatively: !!deferred, platform, install }}>
      {children}
      <InstallGuideDialog open={guideOpen} onClose={() => setGuideOpen(false)} platform={platform} />
    </InstallContext.Provider>
  )
}

export function useInstall() {
  const ctx = useContext(InstallContext)
  if (!ctx) throw new Error('useInstall must be used within InstallProvider')
  return ctx
}
