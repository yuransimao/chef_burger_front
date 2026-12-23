import type { Metadata } from 'next'
import { CartaoAuth, destinoSeguro, FormRecuperar } from '@/features/auth'

export const metadata: Metadata = {
  title: 'Recuperar palavra-passe',
  description: 'Peça um código para definir uma nova palavra-passe.',
}

export default async function RecuperarSenha({ searchParams }: PageProps<'/recuperar-senha'>) {
  return (
    <CartaoAuth
      titulo="Recuperar palavra-passe"
      pergunta="Já se lembrou?"
      alternativa={{ href: '/login', texto: 'Entrar' }}
      destino={destinoSeguro((await searchParams).voltar)}
    >
      <FormRecuperar />
    </CartaoAuth>
  )
}
