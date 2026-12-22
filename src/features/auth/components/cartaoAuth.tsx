import Link from 'next/link'
import { Card, LogoImage } from '@/shared/components'

interface CartaoAuthProps {
  titulo: string
  pergunta: string
  /** Ligação para a outra página, sem perder o sítio para onde a pessoa ia. */
  alternativa: { href: '/login' | '/signup'; texto: string }
  destino: string
  children: React.ReactNode
}

/** Aspecto comum das páginas de login, de registo e de recuperação da palavra-passe. */
export function CartaoAuth({ titulo, pergunta, alternativa, destino, children }: CartaoAuthProps) {
  return (
    <div className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm gap-6 p-6">
        <Link href="/" className="mx-auto">
          <LogoImage className="h-20 w-48" />
        </Link>
        <div className="space-y-2 text-center">
          <h1 className="text-lg font-bold">{titulo}</h1>
          <p className="text-sm text-muted-foreground">
            {pergunta}{' '}
            <Link
              href={`${alternativa.href}?voltar=${encodeURIComponent(destino)}`}
              className="font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {alternativa.texto}
            </Link>
          </p>
        </div>
        {children}
      </Card>
    </div>
  )
}
