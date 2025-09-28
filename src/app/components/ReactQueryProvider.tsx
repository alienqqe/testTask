// 'use client'

// import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
// import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
// import {
//   Persister,
//   PersistQueryClientProvider,
// } from '@tanstack/react-query-persist-client'
// import { useEffect, useState } from 'react'

// const queryClient = new QueryClient({
//   defaultOptions: {
//     queries: {
//       refetchOnWindowFocus: false,
//       staleTime: Infinity,
//       gcTime: 1000 * 60 * 60 * 24, // 24h
//     },
//   },
// })

// export function ReactQueryProvider({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   const [persister, setPersister] = useState<any>(null)
//   const [hydrated, setHydrated] = useState(false)

//   useEffect(() => {
//     const asyncStoragePersister = createAsyncStoragePersister({
//       storage: window.localStorage,
//       key: 'questions-cache',
//     })
//     setPersister(asyncStoragePersister)
//     setHydrated(true)
//   }, [])

//   // if persister is not ready, fallback to QueryClientProvider without persistence
//   if (!hydrated) {
//      return <>{children}</>
//   }

//   return (
//     <PersistQueryClientProvider
//       client={queryClient}
//       persistOptions={{ persister: persister, maxAge: Infinity }}
//     >
//       {children}
//     </PersistQueryClientProvider>
//   )
// }
