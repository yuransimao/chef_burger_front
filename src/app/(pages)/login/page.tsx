import type { Metadata } from 'next'
import Link from 'next/link'
import { LogoImage } from '@/components/logoImage'
import { Card } from '@/components/ui'
import { destinoSeguro } from '@/helps/voltar'
import { FormLogin } from './_components/formLogin'

export const metadata: Metadata = {
  title: 'Entrar',
  description: 'Entre na sua conta para fazer pedidos e reservas.',
}

export default async function Login({ searchParams }: PageProps<'/login'>) {
  const destino = destinoSeguro((await searchParams).voltar)

  return (
    <div className="flex min-h-svh items-center justify-center p-4">
      <Card className="w-full max-w-sm gap-6 p-6">
        <Link href="/" className="mx-auto">
          <LogoImage className="h-20 w-48" />
        </Link>
        <div className="space-y-2 text-center">
          <h1 className="text-lg font-bold">Bem-vindo de volta</h1>
          <p className="text-sm text-muted-foreground">
            Ainda não tem conta?{' '}
            <Link
              href={`/signup?voltar=${encodeURIComponent(destino)}`}
              className="font-bold text-blue-400 hover:underline"
            >
              Criar conta
            </Link>
          </p>
        </div>
        <FormLogin destino={destino} />
      </Card>
    </div>
  )
}
