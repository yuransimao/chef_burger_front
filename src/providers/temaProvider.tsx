'use client'

import { ThemeProvider } from 'next-themes'

/** Escuro por padrão. A escolha fica guardada no navegador. */
export function TemaProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  )
}
