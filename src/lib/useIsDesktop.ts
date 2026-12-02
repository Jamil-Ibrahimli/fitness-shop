import { useSyncExternalStore } from 'react'

// Та же граница, что у шапки: с 960px — компьютерная версия
const QUERY = '(min-width: 960px)'

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}

/** true на компьютере. На телефоне false — компьютерные блоки там даже не загружаются. */
export function useIsDesktop(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}
