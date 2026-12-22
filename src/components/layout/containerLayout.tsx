'use client'

import { usePathname } from 'next/navigation'
import { useSessao, useTempoReal } from '@/hooks'
import { cn } from '@/lib/utils'
import { AlertUserDesative } from '../alertUserDesative'
import { CarrinhoGaveta, CarrinhoLateral } from '../carrinho'
import { DialogPedido } from '../dialogPedido'
import { DialogReserva } from '../dialogReserva'
import { Header } from '../header'
import { MenuMais } from '../sidebar/menuMais'
import { Sidebar } from '../sidebar/sidebar'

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
