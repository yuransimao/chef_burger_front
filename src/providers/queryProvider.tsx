'use client'

import { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import axios from 'axios'

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
            // Repetir só ajuda em falhas de rede ou do servidor, não em 4xx.
            retry: (tentativas, erro) => {
              const estado = axios.isAxiosError(erro) ? (erro.response?.status ?? 0) : 0
              return tentativas < 2 && (estado === 0 || estado >= 500)
            },
          },
        },
      }),
  )

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
