'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import {
  ACarregar, BotaoPrincipal, Campo, ErroAoCarregar, Form, Gestao, Imagem, Interruptor, Tabela,
  useGuardar,
} from '@/shared/components'
import { campos } from '@/shared/utils/validacao'
import { categoriaService } from '../services/categoriaService'
import type { Categoria } from '../types/categoria'

const schema = z.object({
  nome: z.string().trim().min(2, 'Indique o nome').max(50, 'Máximo de 50 caracteres'),
  descricao: z.string().trim().max(200, 'Máximo de 200 caracteres'),
  imageUrl: campos.imagem,
  ativo: z.boolean(),
})

function FormCategoria({ categoria, fechar }: { categoria?: Categoria; fechar: () => void }) {
  const queryClient = useQueryClient()
  const guardar = useGuardar('categorias', categoriaService.guardar, categoria?.id, () => {
    // Desactivar uma categoria esconde também os seus produtos.
    void queryClient.invalidateQueries({ queryKey: ['produtos'] })
    fechar()
  })
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: categoria?.nome ?? '',
      descricao: categoria?.descricao ?? '',
      imageUrl: categoria?.imageUrl ?? '',
      ativo: categoria?.ativo ?? true,
    },
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((dados) => guardar.mutate(dados))} className="space-y-4">
        <Campo control={form.control} name="nome" label="Nome" placeholder="Ex.: Hambúrgueres" />
        <Campo
          multilinha
          control={form.control}
          name="descricao"
          label="Descrição (opcional)"
          placeholder="Ex.: grelhados na hora"
        />
        <Campo
          control={form.control}
          name="imageUrl"
          label="Endereço da imagem"
          placeholder="https://exemplo.com/imagem.png"
          type="url"
        />
        <Interruptor control={form.control} name="ativo" label="Visível no menu" />
        <BotaoPrincipal type="submit" className="w-full" aCarregar={guardar.isPending}>
          Guardar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

function ListaCategorias({ editar }: { editar: (categoria: Categoria) => void }) {
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['categorias', 'gestao'],
    queryFn: categoriaService.listar,
  })
  if (isPending) return <ACarregar />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />

  return (
    <Tabela
      registos={data}
      nome={(categoria) => categoria.nome}
      onEditar={editar}
      colunas={[
        {
          titulo: 'Imagem',
          valor: ({ imageUrl }) => (
            <div className="relative size-10 overflow-hidden rounded">
              <Imagem src={imageUrl} alt="" sizes="40px" />
            </div>
          ),
        },
        { titulo: 'Nome', valor: ({ nome }) => nome },
        { titulo: 'Estado', valor: ({ ativo }) => (ativo ? 'Visível' : 'Escondida') },
      ]}
    />
  )
}

export function GestaoCategorias() {
  return (
    <Gestao<Categoria>
      novo="Nova categoria"
      lista={(editar) => <ListaCategorias editar={editar} />}
      formulario={(categoria, fechar) => <FormCategoria categoria={categoria} fechar={fechar} />}
    />
  )
}
