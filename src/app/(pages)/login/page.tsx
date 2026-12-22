import type { Metadata } from 'next'
import { CartaoAuth, destinoSeguro, FormLogin } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Entrar',
  description: 'Entre na sua conta para fazer pedidos e reservas.',
}

export default async function Login({ searchParams }: PageProps<'/login'>) {
  const destino = destinoSeguro((await searchParams).voltar)

  return (
    <CartaoAuth
      titulo="Bem-vindo de volta"
      pergunta="Ainda não tem conta?"
      alternativa={{ href: '/signup', texto: 'Criar conta' }}
      destino={destino}
    >
      <FormLogin destino={destino} />
    </CartaoAuth>
  )
}
