"use client"

import { useState, useEffect } from "react"
import { getRecentClearanceRequests } from "@/services/clearance.service"
import type { ClearanceRequest } from "@/lib/types"

export function useRecentClearanceRequests() {
  const [data, setData] = useState<ClearanceRequest[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    getRecentClearanceRequests()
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
