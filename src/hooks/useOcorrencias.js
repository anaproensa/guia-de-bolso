import { useCallback } from 'react'
import { useLocalStorageState } from './useLocalStorageState'

const STORAGE_KEY = 'guia-de-bolso:ocorrencias'

export function useOcorrencias() {
  const [ocorrencias, setOcorrencias] = useLocalStorageState(STORAGE_KEY, [])

  const addOcorrencia = useCallback(
    (data) => {
      const ocorrencia = {
        id: `ocorrencia-${Date.now()}`,
        data: new Date().toISOString(),
        situacaoId: data.situacaoId,
        situacaoTitulo: data.situacaoTitulo,
        filhoId: data.filhoId,
      }
      setOcorrencias((prev) => [ocorrencia, ...prev])
      return ocorrencia
    },
    [setOcorrencias],
  )

  const porFilho = useCallback(
    (filhoId) =>
      ocorrencias
        .filter((o) => o.filhoId === filhoId)
        .sort((a, b) => new Date(b.data) - new Date(a.data)),
    [ocorrencias],
  )

  return { addOcorrencia, porFilho }
}
