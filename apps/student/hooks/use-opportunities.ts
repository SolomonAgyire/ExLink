"use client"

import { useState, useEffect } from "react"
import { getOpportunities } from "@/services/opportunities.service"
import type { Opportunity } from "@/lib/types"

export function useOpportunities() {
  const [data, setData] = useState<Opportunity[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    getOpportunities()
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
