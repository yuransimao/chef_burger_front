'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogIn, LogOut } from 'lucide-react'
import { useAuth, useSair } from '@/features/auth'
import { cn } from '@/shared/lib/utils'
import type { Ligacao } from '../ligacoes'

/** Linha do menu, com o ícone à esquerda. */
export const estiloLinha = (activo = false) =>
  cn(
    'flex w-full items-center gap-3 rounded-sm px-4 py-2.5 text-sm transition-colors',
    activo
      ? 'bg-red-500/10 font-semibold text-primary'
      : 'text-muted-foreground hover:bg-red-500/5 hover:text-primary',
  )

/** O endereço destas é também o início do endereço de outras páginas. */
const SO_EXACTAS = ['/', '/painel']

export function useActivo() {
  const pathname = usePathname()
  return (href: string) =>
    SO_EXACTAS.includes(href) ? pathname === href : pathname.startsWith(href)
}

interface ItemMenuProps {
  ligacao: Ligacao
  onEscolher?: () => void
}

export function ItemMenu({ ligacao, onEscolher }: ItemMenuProps) {
  const { cliente } = useAuth()
  const activo = useActivo()(ligacao.href)
  const Icone = ligacao.icone

  if (ligacao.comConta && !cliente) return null
  if (ligacao.soGestor && cliente?.papel !== 'GESTOR') return null

  return (
    <Link
      href={ligacao.href}
      aria-current={activo ? 'page' : undefined}
      onClick={onEscolher}
      className={estiloLinha(activo)}
    >
      <Icone size={18} aria-hidden />
      {ligacao.titulo}
    </Link>
  )
}

/** "Sair" para quem entrou, "Entrar" para os visitantes. */
export function ItemSessao({ onEscolher }: { onEscolher?: () => void }) {
  const { cliente, pronto } = useAuth()
  const sair = useSair()

  if (!pronto) return null
  if (!cliente) {
    return (
      <Link href="/login" onClick={onEscolher} className={estiloLinha()}>
        <LogIn size={18} aria-hidden />
        Entrar
      </Link>
    )
  }
  return (
    <button
      type="button"
      className={estiloLinha()}
      onClick={() => {
        onEscolher?.()
        void sair()
      }}
    >
      <LogOut size={18} aria-hidden />
      Sair
    </button>
  )
}
