'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock, Mail } from 'lucide-react'
import { z } from 'zod'
import { BotaoPrincipal, Campo, Form } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'
import { campos } from '@/shared/utils/validacao'
import { authService } from '../services/authService'

const schema = z.object({ email: campos.email, senha: campos.senha })

export function FormLogin({ destino }: { destino: string }) {
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: '', senha: '' },
  })
  const { errors, isSubmitting } = form.formState

  const entrar = form.handleSubmit(async (dados) => {
    try {
      await authService.entrar(dados)
      router.replace(destino)
    } catch (erro) {
      form.setError('root', { message: mensagemErro(erro, 'Não foi possível entrar') })
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={entrar} className="space-y-4" noValidate>
        <Campo
          control={form.control}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="nome@exemplo.com"
          icon={<Mail />}
        />
        <Campo
          control={form.control}
          name="senha"
          label="Palavra-passe"
          type="password"
          autoComplete="current-password"
          placeholder="A sua palavra-passe"
          icon={<Lock />}
        />
        <Link
          href={`/recuperar-senha?voltar=${encodeURIComponent(destino)}`}
          className="block w-fit text-sm text-muted-foreground hover:text-foreground hover:underline"
        >
          Esqueceu-se da palavra-passe?
        </Link>
        {errors.root && (
          <p role="alert" className="text-sm text-destaque">
            {errors.root.message}
          </p>
        )}
        <BotaoPrincipal type="submit" className="w-full" aCarregar={isSubmitting}>
          Entrar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}
