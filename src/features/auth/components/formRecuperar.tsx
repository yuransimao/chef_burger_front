'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Lock, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { BotaoPrincipal, Button, Campo, Form } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'
import { campos } from '@/shared/utils/validacao'
import { authService } from '../services/authService'
import { AvisoCodigo } from './avisoCodigo'
import { CampoCodigo } from './campoCodigo'

const schemaEmail = z.object({ email: campos.email })

const schemaSenha = z
  .object({ codigo: campos.codigo, novaSenha: campos.novaSenha, confirmacao: z.string() })
  .refine(({ novaSenha, confirmacao }) => novaSenha === confirmacao, {
    path: ['confirmacao'],
    error: 'As palavras-passe não são iguais',
  })

function PedirCodigo({ aoEnviar }: { aoEnviar: (email: string) => void }) {
  const form = useForm({ resolver: zodResolver(schemaEmail), defaultValues: { email: '' } })
  const { errors, isSubmitting } = form.formState

  const pedir = form.handleSubmit(async ({ email }) => {
    try {
      await authService.pedirCodigoDeRecuperacao(email)
      aoEnviar(email)
    } catch (erro) {
      form.setError('root', {
        message: mensagemErro(erro, 'Não foi possível enviar o email. Tente mais tarde.'),
      })
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={pedir} className="space-y-4" noValidate>
        <p className="text-sm text-muted-foreground">
          Indique o email da sua conta e enviamos-lhe um código para definir uma nova palavra-passe.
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
          Enviar código
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

function DefinirSenha({ email, voltar }: { email: string; voltar: () => void }) {
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(schemaSenha),
    defaultValues: { codigo: '', novaSenha: '', confirmacao: '' },
  })
  const { errors, isSubmitting } = form.formState

  const definir = form.handleSubmit(async ({ codigo, novaSenha }) => {
    try {
      await authService.definirNovaSenha({ email, codigo, novaSenha })
      toast.success('Palavra-passe alterada. Já pode entrar.')
      router.replace('/login')
    } catch (erro) {
      form.setError('root', {
        message: mensagemErro(erro, 'Não foi possível alterar a palavra-passe'),
      })
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={definir} className="space-y-4" noValidate>
        <AvisoCodigo email={email} seExistir />
        <CampoCodigo
          control={form.control}
          name="codigo"
          pedirCodigo={() => authService.pedirCodigoDeRecuperacao(email)}
        />
        <Campo
          control={form.control}
          name="novaSenha"
          label="Nova palavra-passe"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo de 8 caracteres"
          icon={<Lock />}
        />
        <Campo
          control={form.control}
          name="confirmacao"
          label="Confirmar palavra-passe"
          type="password"
          autoComplete="new-password"
          placeholder="Repita a nova palavra-passe"
          icon={<Lock />}
        />
        {errors.root && (
          <p role="alert" className="text-sm text-destaque">
            {errors.root.message}
          </p>
        )}
        <BotaoPrincipal type="submit" className="w-full" aCarregar={isSubmitting}>
          Guardar palavra-passe
        </BotaoPrincipal>
        <Button type="button" variant="ghost" className="w-full" onClick={voltar}>
          Usar outro email
        </Button>
      </form>
    </Form>
  )
}

export function FormRecuperar() {
  const [email, setEmail] = useState<string>()

  return email ? (
    <DefinirSenha email={email} voltar={() => setEmail(undefined)} />
  ) : (
    <PedirCodigo aoEnviar={setEmail} />
  )
}
