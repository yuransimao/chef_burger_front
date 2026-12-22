'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Lock } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { BotaoPrincipal, Campo, Form } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'
import { campos } from '@/shared/utils/validacao'
import { authService } from '../services/authService'

const schema = z
  .object({ novaSenha: campos.novaSenha, confirmacao: z.string() })
  .refine(({ novaSenha, confirmacao }) => novaSenha === confirmacao, {
    path: ['confirmacao'],
    error: 'As palavras-passe não são iguais',
  })

export function FormNovaSenha({ token }: { token: string }) {
  const router = useRouter()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { novaSenha: '', confirmacao: '' },
  })
  const { errors, isSubmitting } = form.formState

  const definir = form.handleSubmit(async ({ novaSenha }) => {
    try {
      await authService.definirNovaSenha({ token, novaSenha })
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
            {errors.root.message}{' '}
            <Link href="/recuperar-senha" className="font-bold underline">
              Pedir outro link
            </Link>
          </p>
        )}
        <BotaoPrincipal type="submit" className="w-full" aCarregar={isSubmitting}>
          Guardar palavra-passe
        </BotaoPrincipal>
      </form>
    </Form>
  )
}
