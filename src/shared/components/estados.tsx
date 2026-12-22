import type { LucideIcon } from 'lucide-react'
import { AlertCircle } from 'lucide-react'
import { mensagemErro } from '@/shared/lib/axios'
import { cn } from '@/shared/lib/utils'
import { Badge, Button } from './ui'

export function ACarregar({ texto = 'A carregar...' }: { texto?: string }) {
  return (
    <div role="status" className="flex h-64 items-center justify-center">
      <div className="size-8 animate-spin rounded-full border-b-2 border-destaque" />
      <span className="sr-only">{texto}</span>
    </div>
  )
}

interface AvisoProps {
  icon: LucideIcon
  titulo: string
  children?: React.ReactNode
}

/** Mensagem centrada para listas vazias e páginas que pedem uma acção. */
export function Aviso({ icon: Icone, titulo, children }: AvisoProps) {
  return (
    <div className="flex min-h-64 flex-col items-center justify-center gap-3 p-4 text-center text-sm text-muted-foreground">
      <Icone className="size-10" aria-hidden />
      <p className="text-lg font-semibold text-foreground">{titulo}</p>
      {children}
    </div>
  )
}

export function ErroAoCarregar({ erro, repetir }: { erro: unknown; repetir: () => void }) {
  return (
    <Aviso icon={AlertCircle} titulo="Não foi possível carregar">
      <p>{mensagemErro(erro, 'O servidor não respondeu como esperado.')}</p>
      <Button variant="outline" onClick={repetir}>
        Tentar novamente
      </Button>
    </Aviso>
  )
}

export interface Aparencia {
  texto: string
  cor: string
}

export function Etiqueta({ texto, cor }: Aparencia) {
  return <Badge className={cn('border-transparent', cor)}>{texto}</Badge>
}
