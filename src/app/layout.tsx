import type { Metadata } from 'next'
import { Roboto } from 'next/font/google'
import { ContainerLayout } from '@/components/layout/containerLayout'
import { Toaster } from '@/components/ui'
import { QueryProvider } from '@/provider/QueryProvider'
import { StoreProvider } from '@/store/storeProvider'
import './styles/globals.css'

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
    <html lang="pt" className={roboto.variable}>
      <body>
        <QueryProvider>
          <StoreProvider>
            <ContainerLayout>{children}</ContainerLayout>
            <Toaster position="top-center" />
          </StoreProvider>
        </QueryProvider>
      </body>
    </html>
  )
}
