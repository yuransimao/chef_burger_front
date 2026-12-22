import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { CartaoAuth, FormNovaSenha } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Nova palavra-passe',
  // O endereço desta página tem o token do email.
  referrer: 'no-referrer',
  robots: { index: false },
}

export default async function NovaSenha({ searchParams }: PageProps<'/nova-senha'>) {
  const { token } = await searchParams
  if (typeof token !== 'string') redirect('/recuperar-senha')

  return (
    <CartaoAuth
      titulo="Nova palavra-passe"
      pergunta="Já se lembrou da antiga?"
      alternativa={{ href: '/login', texto: 'Entrar' }}
      destino="/"
    >
      <FormNovaSenha token={token} />
    </CartaoAuth>
  )
}
