"use client"

import { useState, useEffect } from "react"
import { getCandidates } from "@/services/candidates.service"
import type { Candidate } from "@/lib/types"

export function useCandidates() {
  const [data, setData] = useState<Candidate[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    getCandidates()
      .then((list) => {
        if (!cancelled) setData(list)
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err : new Error(String(err)))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return { data, loading, error }
}
