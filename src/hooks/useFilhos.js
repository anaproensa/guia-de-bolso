import { useCallback } from 'react'
import { useLocalStorageState } from './useLocalStorageState'

const STORAGE_KEY = 'guia-de-bolso:filhos'

export function useFilhos() {
  const [filhos, setFilhos] = useLocalStorageState(STORAGE_KEY, [])

  const addFilho = useCallback(
    (data) => {
      const filho = { id: `filho-${Date.now()}`, nome: data.nome, idade: data.idade }
      setFilhos((prev) => [...prev, filho])
      return filho
    },
    [setFilhos],
  )

  return { filhos, addFilho }
}
