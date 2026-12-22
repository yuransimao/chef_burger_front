import type { Metadata } from 'next'
import Link from 'next/link'
import { CartaoAuth, destinoSeguro, FormSignup } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Criar conta',
  description: 'Crie a sua conta para fazer pedidos e reservas no Chef Burger.',
}

export default async function Signup({ searchParams }: PageProps<'/signup'>) {
  const destino = destinoSeguro((await searchParams).voltar)

  return (
    <CartaoAuth
      titulo="Criar conta"
      pergunta="Já tem conta?"
      alternativa={{ href: '/login', texto: 'Entrar' }}
      destino={destino}
    >
      <FormSignup destino={destino} />
      <p className="text-center text-xs text-muted-foreground">
        Ao criar conta, aceita a{' '}
        <Link href="/privacidade" className="underline">
          política de privacidade
        </Link>
        .
      </p>
    </CartaoAuth>
  )
}
