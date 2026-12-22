import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { LogoImage } from '@/components/logoImage'
import { destinoSeguro } from '@/helps/voltar'
import { FormSignup } from './_components/formSignup'

export const metadata: Metadata = {
  title: 'Criar conta',
  description: 'Crie a sua conta para fazer pedidos e reservas no Chef Burger.',
}

export default async function Signup({ searchParams }: PageProps<'/signup'>) {
  const destino = destinoSeguro((await searchParams).voltar)

  return (
    <div className="flex min-h-svh">
      <div className="relative hidden flex-1 brightness-50 md:block">
        <Image fill priority src="/restaurantchef.jpg" alt="" sizes="65vw" className="object-cover" />
      </div>
      <div className="flex w-full flex-col justify-center gap-6 px-6 py-8 md:w-96">
        <Link href="/" className="mx-auto">
          <LogoImage className="h-16" />
        </Link>
        <div className="space-y-2 text-center">
          <h1 className="text-lg font-bold">Criar conta</h1>
          <p className="text-sm text-muted-foreground">
            Já tem conta?{' '}
            <Link
              href={`/login?voltar=${encodeURIComponent(destino)}`}
              className="font-bold text-blue-400 hover:underline"
            >
              Entrar
            </Link>
          </p>
        </div>
        <FormSignup destino={destino} />
        <p className="text-center text-xs text-muted-foreground">
          Ao criar conta, aceita a{' '}
          <Link href="/privacidade" className="underline">
            política de privacidade
          </Link>
          .
        </p>
      </div>
    </div>
  )
}
