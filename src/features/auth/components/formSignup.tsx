'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Lock, Mail, MapPinned, Phone, User } from 'lucide-react'
import { toast } from 'sonner'
import { z } from 'zod'
import { BotaoPrincipal, Button, Campo, Form } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'
import { campos } from '@/shared/utils/validacao'
import { authService, type RegistoDto } from '../services/authService'
import { AvisoCodigo } from './avisoCodigo'
import { CampoCodigo } from './campoCodigo'

const schema = z.object({
  nome: campos.nome,
  email: campos.email,
  telefone: campos.telefone,
  endereco: campos.endereco,
  senha: campos.novaSenha,
})

const schemaCodigo = z.object({ codigo: campos.codigo })

type DadosConta = Omit<RegistoDto, 'codigo'>

interface ConfirmarEmailProps {
  dados: DadosConta
  destino: string
  voltar: () => void
}

function ConfirmarEmail({ dados, destino, voltar }: ConfirmarEmailProps) {
  const router = useRouter()
  const form = useForm({ resolver: zodResolver(schemaCodigo), defaultValues: { codigo: '' } })
  const { errors, isSubmitting } = form.formState

  const registar = form.handleSubmit(async ({ codigo }) => {
    try {
      await authService.registar({ ...dados, codigo })
      toast.success('Conta criada com sucesso')
      router.replace(destino)
    } catch (erro) {
      form.setError('root', { message: mensagemErro(erro, 'Não foi possível criar a conta') })
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={registar} className="space-y-4" noValidate>
        <AvisoCodigo email={dados.email} />
        <CampoCodigo
          control={form.control}
          name="codigo"
          pedirCodigo={() => authService.pedirCodigoDeRegisto(dados.email)}
        />
        {errors.root && (
          <p role="alert" className="text-sm text-destaque">
            {errors.root.message}
          </p>
        )}
        <BotaoPrincipal type="submit" className="w-full" aCarregar={isSubmitting}>
          Confirmar e criar conta
        </BotaoPrincipal>
        <Button type="button" variant="ghost" className="w-full" onClick={voltar}>
          Alterar os dados
        </Button>
      </form>
    </Form>
  )
}

export function FormSignup({ destino }: { destino: string }) {
  const [dados, setDados] = useState<DadosConta>()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { nome: '', email: '', telefone: '', endereco: '', senha: '' },
  })
  const { errors, isSubmitting } = form.formState

  const pedirCodigo = form.handleSubmit(async (valores) => {
    try {
      await authService.pedirCodigoDeRegisto(valores.email)
      setDados(valores)
    } catch (erro) {
      form.setError('root', {
        message: mensagemErro(erro, 'Não foi possível enviar o código. Tente mais tarde.'),
      })
    }
  })

  // Este formulário mantém os valores, para a pessoa poder voltar e corrigi-los.
  if (dados) {
    return <ConfirmarEmail dados={dados} destino={destino} voltar={() => setDados(undefined)} />
  }

  return (
    <Form {...form}>
      <form onSubmit={pedirCodigo} className="space-y-4" noValidate>
        <Campo
          control={form.control}
          name="nome"
          label="Nome"
          autoComplete="name"
          placeholder="O seu nome completo"
          icon={<User />}
        />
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
          name="telefone"
          label="Telefone"
          type="tel"
          autoComplete="tel"
          placeholder="+244 923 456 789"
          icon={<Phone />}
        />
        <Campo
          control={form.control}
          name="endereco"
          label="Endereço"
          autoComplete="street-address"
          placeholder="Rua, número e bairro"
          icon={<MapPinned />}
        />
        <Campo
          control={form.control}
          name="senha"
          label="Palavra-passe"
          type="password"
          autoComplete="new-password"
          placeholder="Mínimo de 8 caracteres"
          icon={<Lock />}
        />
        {errors.root && (
          <p role="alert" className="text-sm text-destaque">
            {errors.root.message}
          </p>
        )}
        <BotaoPrincipal type="submit" className="w-full" aCarregar={isSubmitting}>
          Continuar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}
