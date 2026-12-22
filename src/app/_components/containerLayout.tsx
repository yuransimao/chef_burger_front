'use client'

import { usePathname } from 'next/navigation'
import { AlertUserDesative, useSessao } from '@/features/auth'
import { CarrinhoGaveta, CarrinhoLateral } from '@/features/carrinho'
import { Header, MenuMais, Sidebar } from '@/features/navegacao'
import { DialogPedido, useTempoReal } from '@/features/pedidos'
import { DialogReserva } from '@/features/reservas'
import { cn } from '@/shared/lib/utils'

export function ContainerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  useSessao()
  useTempoReal()

  if (pathname === '/login' || pathname === '/signup') return <main>{children}</main>

  const comCarrinho = pathname === '/' || pathname === '/search'

  return (
    <>
      <Header />
      <Sidebar />
      <main
        className={cn(
          'px-4 pt-24 pb-28 md:px-8 lg:ml-56 lg:pb-12',
          comCarrinho && 'lg:mr-[calc(20%+1.5rem)]',
        )}
      >
        {children}
      </main>
      {comCarrinho && <CarrinhoLateral />}

      <AlertUserDesative />
      <CarrinhoGaveta />
      <MenuMais />
      <DialogPedido />
      <DialogReserva />
    </>
  )
}
