import { useCallback, useEffect, useState } from 'react'
import { SEED_CRIANCAS, SEED_ADULTOS } from '../data/seed'

const STORAGE_KEY = 'guia-de-bolso:situacoes-custom'
const PREFIXES = { criancas: 'C', adultos: 'A' }

function loadCustom() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveCustom(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

function nextId(area, allSituations) {
  const prefix = PREFIXES[area]
  const numbers = allSituations
    .filter((s) => s.area === area)
    .map((s) => parseInt(s.id.split('-')[1], 10))
    .filter((n) => !Number.isNaN(n))
  const next = numbers.length ? Math.max(...numbers) + 1 : 1
  return `${prefix}-${String(next).padStart(2, '0')}`
}

export function useSituations() {
  const [custom, setCustom] = useState(loadCustom)

  useEffect(() => {
    saveCustom(custom)
  }, [custom])

  const all = [...SEED_CRIANCAS, ...SEED_ADULTOS, ...custom]

  const addSituation = useCallback(
    (data) => {
      const id = nextId(data.area, all)
      const situacao = { ...data, id }
      setCustom((prev) => [...prev, situacao])
      return situacao
    },
    [all],
  )

  return { situations: all, addSituation }
}
