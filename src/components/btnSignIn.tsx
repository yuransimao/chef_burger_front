'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ChevronDown, LogIn } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/hooks'
import { mensagemErro } from '@/lib/axios'
import { authService } from '@/services/authService'
import {
  Avatar, AvatarFallback, DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from './ui'

const iniciais = (nome: string) =>
  nome.split(/\s+/).slice(0, 2).map((parte) => parte[0]).join('').toUpperCase()

export function BtnSignIn() {
  const { cliente, pronto } = useAuth()
  const router = useRouter()

  async function sair() {
    try {
      await authService.sair()
      router.push('/')
    } catch (erro) {
      toast.error(mensagemErro(erro, 'Não foi possível sair. Tente novamente.'))
    }
  }

  if (!pronto) return <div className="h-10 w-20 animate-pulse rounded-sm bg-card" />

  if (!cliente) {
    return (
      <Link href="/login" className="flex items-center gap-3 p-2 text-sm font-medium">
        Entrar
        <LogIn size={18} aria-hidden />
      </Link>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Conta de ${cliente.nome}`}
        className="flex items-center gap-2 rounded-sm bg-card p-2 transition hover:brightness-125"
      >
        <Avatar className="size-7">
          <AvatarFallback className="bg-red-700 text-xs text-white">
            {iniciais(cliente.nome)}
          </AvatarFallback>
        </Avatar>
        <span className="hidden max-w-36 truncate text-sm font-semibold md:block">
          {cliente.nome}
        </span>
        <ChevronDown size={14} aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>A minha conta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/perfil">Perfil</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/reservas">As minhas reservas</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/pedidos">Os meus pedidos</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={sair}>Sair</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
