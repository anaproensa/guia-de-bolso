import { useCallback } from 'react'
import { useLocalStorageState } from './useLocalStorageState'

const STORAGE_KEY = 'guia-de-bolso:trilhas-progresso'

export function useTrilhaProgress() {
  const [progresso, setProgresso] = useLocalStorageState(STORAGE_KEY, {})

  const diasConcluidos = useCallback(
    (trilhaId) => progresso[trilhaId] || [],
    [progresso],
  )

  const isDiaConcluido = useCallback(
    (trilhaId, numero) => diasConcluidos(trilhaId).includes(numero),
    [diasConcluidos],
  )

  const toggleDia = useCallback(
    (trilhaId, numero) => {
      setProgresso((prev) => {
        const atuais = prev[trilhaId] || []
        const jaConcluido = atuais.includes(numero)
        const novos = jaConcluido
          ? atuais.filter((n) => n !== numero)
          : [...atuais, numero]
        return { ...prev, [trilhaId]: novos }
      })
    },
    [setProgresso],
  )

  const contarConcluidos = useCallback(
    (trilhaId) => diasConcluidos(trilhaId).length,
    [diasConcluidos],
  )

  return { isDiaConcluido, toggleDia, contarConcluidos }
}
