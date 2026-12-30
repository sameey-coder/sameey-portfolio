import { useSyncExternalStore } from 'react'

export function useMediaQuery(query) {
  const subscribe = (onStoreChange) => {
    const mql = window.matchMedia(query)
    mql.addEventListener('change', onStoreChange)
    return () => mql.removeEventListener('change', onStoreChange)
  }

  const getSnapshot = () => window.matchMedia(query).matches
  const getServerSnapshot = () => false

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useIsTouchDevice() {
  return useMediaQuery('(pointer: coarse), (hover: none)')
}
