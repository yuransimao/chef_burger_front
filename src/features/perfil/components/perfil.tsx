'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { z } from 'zod'
import { definirCliente, useAuth } from '@/features/auth'
import { BotaoPrincipal, Button, Campo, Card, Form } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'
import type { Cliente } from '@/shared/types/cliente'
import { campos } from '@/shared/utils/validacao'
import { useAppDispatch } from '@/store/hooks'
import { perfilService } from '../services/perfilService'

const schemaDados = z.object({
  nome: campos.nome,
  telefone: campos.telefone,
  endereco: campos.endereco,
})
const schemaSenha = z.object({ senhaActual: campos.senha, novaSenha: campos.novaSenha })
const schemaEliminar = z.object({ senha: campos.senha })

function Seccao({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <Card className="gap-4 p-5">
      <h2 className="font-semibold">{titulo}</h2>
      {children}
    </Card>
  )
}

function FormDados({ cliente }: { cliente: Cliente }) {
  const dispatch = useAppDispatch()
  const form = useForm({
    resolver: zodResolver(schemaDados),
    defaultValues: {
      nome: cliente.nome,
      telefone: cliente.telefone ?? '',
      endereco: cliente.endereco ?? '',
    },
  })

  const guardar = form.handleSubmit(async (dados) => {
    try {
      dispatch(definirCliente(await perfilService.actualizar(dados)))
      toast.success('Dados guardados')
    } catch (erro) {
      toast.error(mensagemErro(erro, 'Não foi possível guardar os dados'))
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={guardar} className="space-y-4" noValidate>
        <Campo
          control={form.control}
          name="nome"
          label="Nome"
          autoComplete="name"
          placeholder="O seu nome completo"
        />
        <Campo
          control={form.control}
          name="telefone"
          label="Telefone"
          type="tel"
          autoComplete="tel"
          placeholder="+244 923 456 789"
        />
        <Campo
          control={form.control}
          name="endereco"
          label="Endereço"
          autoComplete="street-address"
          placeholder="Rua, número e bairro"
        />
        <BotaoPrincipal type="submit" aCarregar={form.formState.isSubmitting}>
          Guardar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

function FormSenha() {
  const form = useForm({
    resolver: zodResolver(schemaSenha),
    defaultValues: { senhaActual: '', novaSenha: '' },
  })

  const mudar = form.handleSubmit(async (dados) => {
    try {
      await perfilService.mudarSenha(dados)
      form.reset()
      toast.success('Palavra-passe alterada. As sessões noutros dispositivos foram terminadas.')
    } catch (erro) {
      toast.error(mensagemErro(erro, 'Não foi possível alterar a palavra-passe'))
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={mudar} className="space-y-4" noValidate>
        <Campo
          control={form.control}
          name="senhaActual"
          label="Palavra-passe actual"
          placeholder="A palavra-passe que usa agora"
          type="password"
          autoComplete="current-password"
        />
        <Campo
          control={form.control}
          name="novaSenha"
          label="Nova palavra-passe"
          placeholder="Mínimo de 8 caracteres"
          type="password"
          autoComplete="new-password"
        />
        <BotaoPrincipal type="submit" aCarregar={form.formState.isSubmitting}>
          Alterar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

function FormEliminar() {
  const router = useRouter()
  const form = useForm({ resolver: zodResolver(schemaEliminar), defaultValues: { senha: '' } })

  const eliminar = form.handleSubmit(async ({ senha }) => {
    try {
      await perfilService.eliminarConta(senha)
      toast.success('Conta eliminada')
      router.replace('/')
    } catch (erro) {
      toast.error(mensagemErro(erro, 'Não foi possível eliminar a conta'))
    }
  })

  return (
    <Form {...form}>
      <form onSubmit={eliminar} className="space-y-4" noValidate>
        <p className="text-sm text-muted-foreground">
          O seu nome, email, telefone e endereço são apagados de vez. Os pedidos ficam guardados sem
          identificação. Esta acção não pode ser desfeita.
        </p>
        <Campo
          control={form.control}
          name="senha"
          label="Confirme com a sua palavra-passe"
          placeholder="A sua palavra-passe"
          type="password"
          autoComplete="current-password"
        />
        <Button type="submit" variant="destructive" disabled={form.formState.isSubmitting}>
          Eliminar a conta
        </Button>
      </form>
    </Form>
  )
}

export function Perfil() {
  const { cliente } = useAuth()
  if (!cliente) return null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Perfil</h1>
        <p className="text-sm text-muted-foreground">{cliente.email}</p>
      </div>
      <Seccao titulo="Os meus dados">
        <FormDados cliente={cliente} />
      </Seccao>
      <Seccao titulo="Palavra-passe">
        <FormSenha />
      </Seccao>
      <Seccao titulo="Eliminar a conta">
        <FormEliminar />
      </Seccao>
    </div>
  )
}
