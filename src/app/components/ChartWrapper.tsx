'use client'

import React, { useState, useEffect } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  Persister,
  PersistQueryClientProvider,
} from '@tanstack/react-query-persist-client'
import Chart from './Chart'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import Loader from './Loader'

export default function ChartWrapper() {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            staleTime: Infinity,
            gcTime: Infinity,
          },
        },
      })
  )
  const [hydrated, setHydrated] = useState(false)
  const [persister, setPersister] = useState<Persister | null>(null)

  useEffect(() => {
    const asyncPersister = createAsyncStoragePersister({
      storage: window.localStorage,
      key: 'questions-cache',
    })
    setPersister(asyncPersister)
    setHydrated(true)
  }, [])

  if (!hydrated || !persister) return <Loader />

  return (
    <QueryClientProvider client={queryClient}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister, maxAge: Infinity }}
      >
        <Chart />
      </PersistQueryClientProvider>
    </QueryClientProvider>
  )
}
