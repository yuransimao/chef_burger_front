'use client'

import Link from 'next/link'
import { Ellipsis, LayoutDashboard, NotebookPen, ShoppingCart } from 'lucide-react'
import { useAbrirModal, useAuth } from '@/features/auth'
import { useCarrinho } from '@/features/carrinho'
import { LogoImage } from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { abrirModal as abrirSemLogin } from '@/shared/store/modalSlice'
import { useAppDispatch } from '@/store/hooks'
import {
  AJUDA, FAVORITOS, type Ligacao, MENU, PEDIDOS, PERFIL, PRIVACIDADE, RESERVAS,
} from '../ligacoes'
import { estiloLinha, ItemMenu, ItemSessao, useActivo } from './itemMenu'

const PAINEL: Ligacao = { href: '/painel', titulo: 'Painel', icone: LayoutDashboard }

function Grupo({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={titulo} className="space-y-1">
      <p aria-hidden className="px-4 pb-1 text-xs font-medium text-muted-foreground">
        {titulo}
      </p>
      {children}
    </div>
  )
}

/** Barra lateral, em ecrãs grandes. */
function MenuLateral() {
  const { daEquipa } = useAuth()
  const abrirModal = useAbrirModal()

  return (
    <aside className="item_scroll fixed bottom-0 left-0 z-30 hidden h-svh w-56 flex-col gap-6 overflow-y-auto rounded-r-lg bg-card px-2 py-6 lg:flex">
      <Link href="/" className="w-fit shrink-0 px-4">
        <LogoImage className="w-14" />
      </Link>
      <nav aria-label="Principal" className="flex flex-1 flex-col gap-6">
        <Grupo titulo="Restaurante">
          <ItemMenu ligacao={MENU} />
          <ItemMenu ligacao={FAVORITOS} />
          <button type="button" className={estiloLinha()} onClick={() => abrirModal('reserva')}>
            <NotebookPen size={18} aria-hidden />
            Fazer reserva
          </button>
          {daEquipa && <ItemMenu ligacao={PAINEL} />}
        </Grupo>
        <Grupo titulo="A minha conta">
          <ItemMenu ligacao={PEDIDOS} />
          <ItemMenu ligacao={RESERVAS} />
          <ItemMenu ligacao={PERFIL} />
        </Grupo>
        <div className="mt-auto space-y-1 border-t pt-4">
          <ItemMenu ligacao={AJUDA} />
          <ItemMenu ligacao={PRIVACIDADE} />
          <ItemSessao />
        </div>
      </nav>
    </aside>
  )
}

const estiloBarra = (activo = false) =>
  cn(
    'relative flex min-w-0 flex-1 flex-col items-center gap-1.5 py-3 text-xs transition-colors',
    activo ? 'font-semibold text-primary' : 'text-muted-foreground',
  )

/** Barra inferior, em telemóveis e tablets. */
function BarraInferior() {
  const { daEquipa } = useAuth()
  const { quantidade } = useCarrinho()
  const abrirModal = useAbrirModal()
  const dispatch = useAppDispatch()
  const activo = useActivo()

  const ligacao = ({ href, titulo, icone: Icone }: Ligacao) => (
    <Link
      href={href}
      aria-current={activo(href) ? 'page' : undefined}
      className={estiloBarra(activo(href))}
    >
      <Icone size={18} aria-hidden />
      {titulo}
    </Link>
  )

  return (
    <nav
      aria-label="Principal"
      className="fixed bottom-0 left-0 z-30 flex w-full border-t bg-card px-1 lg:hidden"
    >
      {ligacao(MENU)}
      {ligacao(PEDIDOS)}
      <button type="button" className={estiloBarra()} onClick={() => abrirModal('reserva')}>
        <NotebookPen size={18} aria-hidden />
        Reservar
      </button>
      <button type="button" className={estiloBarra()} onClick={() => abrirModal('carrinho')}>
        <ShoppingCart size={18} aria-hidden />
        Carrinho
        {quantidade > 0 && (
          <span className="absolute top-1 left-1/2 ml-1 min-w-5 rounded-full bg-red-600 px-1 text-center text-xs text-white">
            {quantidade}
            <span className="sr-only"> no carrinho</span>
          </span>
        )}
      </button>
      {daEquipa && ligacao(PAINEL)}
      <button type="button" className={estiloBarra()} onClick={() => dispatch(abrirSemLogin('mais'))}>
        <Ellipsis size={18} aria-hidden />
        Mais
      </button>
    </nav>
  )
}

export function Sidebar() {
  return (
    <>
      <MenuLateral />
      <BarraInferior />
    </>
  )
}
