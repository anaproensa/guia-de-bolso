import { useCallback } from 'react'
import { useLocalStorageState } from './useLocalStorageState'

const STORAGE_KEY = 'guia-de-bolso:desafios-feitos'

export function useDesafiosFeitos() {
  const [feitos, setFeitos] = useLocalStorageState(STORAGE_KEY, {})

  const isFeito = useCallback((desafioId) => Boolean(feitos[desafioId]), [feitos])

  const toggleFeito = useCallback(
    (desafioId) => {
      setFeitos((prev) => {
        const next = { ...prev }
        if (next[desafioId]) {
          delete next[desafioId]
        } else {
          next[desafioId] = new Date().toISOString()
        }
        return next
      })
    },
    [setFeitos],
  )

  return { isFeito, toggleFeito }
}
