'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Lock } from 'lucide-react'
import { ACarregar, Aviso, BotaoPrincipal } from '@/shared/components'
import type { Papel } from '@/shared/types/cliente'
import { useAuth } from '../hooks/useAuth'

interface RequerLoginProps {
  papeis?: Papel[]
  children: React.ReactNode
}

/** A protecção real está no backend. Aqui só se explica à pessoa o que falta. */
export function RequerLogin({ papeis, children }: RequerLoginProps) {
  const { cliente, pronto } = useAuth()
  const pathname = usePathname()

  if (!pronto) return <ACarregar />

  if (!cliente) {
    return (
      <Aviso icon={Lock} titulo="Entre na sua conta">
        <p>Precisa de iniciar sessão para ver esta página.</p>
        <BotaoPrincipal asChild>
          <Link href={`/login?voltar=${encodeURIComponent(pathname)}`}>Entrar</Link>
        </BotaoPrincipal>
      </Aviso>
    )
  }

  if (papeis && !papeis.includes(cliente.papel)) {
    return (
      <Aviso icon={Lock} titulo="Sem acesso">
        <p>A sua conta não tem permissão para ver esta página.</p>
      </Aviso>
    )
  }

  return children
}
