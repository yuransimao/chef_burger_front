'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail } from 'lucide-react'
import { z } from 'zod'
import { BotaoPrincipal, Campo, Form } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'
import { campos } from '@/shared/utils/validacao'
import { authService } from '../services/authService'

const schema = z.object({ email: campos.email })

export function FormRecuperar() {
  const [enviadoPara, setEnviadoPara] = useState<string>()
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { email: '' } })
  const { errors, isSubmitting } = form.formState

  const pedir = form.handleSubmit(async ({ email }) => {
    try {
      await authService.recuperar(email)
      setEnviadoPara(email)
    } catch (erro) {
      form.setError('root', {
        message: mensagemErro(erro, 'Não foi possível enviar o email. Tente mais tarde.'),
      })
    }
  })

  if (enviadoPara) {
    return (
      <div role="status" className="space-y-2 text-center text-sm text-muted-foreground">
        <p>
          Se existir uma conta com o email{' '}
          <strong className="break-words text-foreground">{enviadoPara}</strong>, vai receber um link
          para definir uma nova palavra-passe.
        </p>
        <p>O link funciona durante 60 minutos. Se não o encontrar, veja no spam.</p>
      </div>
    )
  }

  return (
    <Form {...form}>
      <form onSubmit={pedir} className="space-y-4" noValidate>
        <p className="text-sm text-muted-foreground">
          Indique o email da sua conta e enviamos-lhe um link para definir uma nova palavra-passe.
        </p>
        <Campo
          control={form.control}
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="nome@exemplo.com"
          icon={<Mail />}
        />
        {errors.root && (
          <p role="alert" className="text-sm text-destaque">
            {errors.root.message}
          </p>
        )}
        <BotaoPrincipal type="submit" className="w-full" aCarregar={isSubmitting}>
          Enviar link
        </BotaoPrincipal>
      </form>
    </Form>
  )
}
