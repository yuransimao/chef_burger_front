'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BookCheck, BookOpenText, CalendarDays, LayoutDashboard, NotebookPen, ShoppingCart,
} from 'lucide-react'
import { useAbrirModal, useAuth, useCarrinho } from '@/hooks'
import { cn } from '@/lib/utils'
import { LogoImage } from '../logoImage'

const estilo = (activo = false) =>
  cn(
    'relative flex w-full flex-col items-center gap-1.5 rounded-sm px-1 py-3 text-xs whitespace-nowrap transition-colors',
    'lg:flex-row lg:gap-3 lg:px-6 lg:text-base',
    activo
      ? 'font-semibold text-primary lg:bg-red-500/10'
      : 'text-muted-foreground hover:bg-red-500/5 hover:text-primary',
  )

export function Sidebar() {
  const pathname = usePathname()
  const { daEquipa } = useAuth()
  const { quantidade } = useCarrinho()
  const abrirModal = useAbrirModal()

  const ligacao = (href: string, titulo: string, icone: React.ReactNode, classe = '') => {
    const activo = href === '/' ? pathname === '/' : pathname.startsWith(href)
    return (
      <Link href={href} aria-current={activo ? 'page' : undefined} className={cn(estilo(activo), classe)}>
        {icone}
        {titulo}
      </Link>
    )
  }

  return (
    <aside className="fixed bottom-0 left-0 z-30 w-full border-t bg-card lg:h-svh lg:w-56 lg:rounded-r-lg lg:border-t-0 lg:py-6">
      <Link href="/" className="mb-12 hidden justify-center lg:flex">
        <LogoImage />
      </Link>

      <nav aria-label="Principal" className="flex items-center px-2 lg:flex-col lg:gap-3">
        {ligacao('/', 'Menu', <BookOpenText size={18} aria-hidden />)}
        {ligacao('/pedidos', 'Pedidos', <BookCheck size={18} aria-hidden />)}
        {ligacao('/reservas', 'Reservas', <CalendarDays size={18} aria-hidden />, 'hidden lg:flex')}
        <button type="button" className={estilo()} onClick={() => abrirModal('reserva')}>
          <NotebookPen size={18} aria-hidden />
          Fazer reserva
        </button>
        <button
          type="button"
          className={cn(estilo(), 'lg:hidden')}
          onClick={() => abrirModal('carrinho')}
        >
          <ShoppingCart size={18} aria-hidden />
          Carrinho
          {quantidade > 0 && (
            <span className="absolute top-1 left-1/2 ml-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs text-white">
              {quantidade}
              <span className="sr-only"> no carrinho</span>
            </span>
          )}
        </button>
        {daEquipa && ligacao('/painel', 'Painel', <LayoutDashboard size={18} aria-hidden />)}
      </nav>
    </aside>
  )
}
