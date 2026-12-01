import { useSyncExternalStore } from 'react'

const noop = () => () => {}

// false no HTML pré-renderizado e na hidratação; true depois. Para partes que dependem do navegador.
export const useMounted = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
