'use client'

import { usePathname } from 'next/navigation'
import { AlertUserDesative, useSessao } from '@/features/auth'
import { useSincronizarFavoritos } from '@/features/cardapio'
import { CarrinhoGaveta, CarrinhoLateral } from '@/features/carrinho'
import { Header, MenuGestao, MenuMais, Sidebar } from '@/features/navegacao'
import { DialogPedido } from '@/features/pedidos'
import { DialogReserva } from '@/features/reservas'
import { cn } from '@/shared/lib/utils'
import { useTempoReal } from '../_hooks/useTempoReal'

const SEM_MENU = ['/login', '/signup', '/recuperar-senha']

export function ContainerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  useSessao()
  useTempoReal()
  useSincronizarFavoritos()

  if (SEM_MENU.includes(pathname)) return <main>{children}</main>

  const comCarrinho =
    pathname === '/' || pathname === '/search' || pathname.startsWith('/produto/')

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
      <MenuGestao />
      <DialogPedido />
      <DialogReserva />
    </>
  )
}
