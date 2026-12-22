import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import './styles/globals.css'
import { Toaster } from '@/shared/components'
import { ContainerLayout } from '@/app/_components/containerLayout'
import { QueryProvider } from '@/providers/queryProvider'
import { StoreProvider } from '@/providers/storeProvider'
import { TemaProvider } from '@/providers/temaProvider'

export const metadata: Metadata = {
  title: { default: 'Menu | Chef Burger', template: '%s | Chef Burger' },
  description: 'Veja o cardápio, faça o seu pedido e reserve mesa no Chef Burger.',
}

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
})

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt" className={roboto.variable} suppressHydrationWarning>
      <body>
        <TemaProvider>
          <QueryProvider>
            <StoreProvider>
              <ContainerLayout>{children}</ContainerLayout>
              <Toaster position="top-center" />
            </StoreProvider>
          </QueryProvider>
        </TemaProvider>
      </body>
    </html>
  )
}
