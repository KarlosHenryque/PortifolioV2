// Pequeno store do progresso de carregamento (lido pelo Loader, escrito pela cena 3D).
import { useSyncExternalStore } from 'react'

const initial = { progress: 0, done: false }
let state = initial
const subs = new Set<() => void>()

export function setLoad(patch: Partial<typeof state>) {
  state = { ...state, ...patch, progress: Math.max(state.progress, patch.progress ?? 0) }
  subs.forEach((f) => f())
}

export const useLoad = () =>
  useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
    () => initial,
  )
