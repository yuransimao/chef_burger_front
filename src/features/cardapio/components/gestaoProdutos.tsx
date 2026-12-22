'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { z } from 'zod'
import {
  ACarregar, BotaoPrincipal, Campo, ErroAoCarregar, Form, FormControl, FormField, FormItem,
  FormLabel, FormMessage, Gestao, Imagem, Interruptor, Paginacao, Pesquisa, Select, SelectContent,
  SelectItem, SelectTrigger, SelectValue, Tabela, useGuardar,
} from '@/shared/components'
import { FormatCurrency } from '@/shared/utils/formatCurrency'
import { campos } from '@/shared/utils/validacao'
import { categoriaService } from '../services/categoriaService'
import { produtoService } from '../services/produtoService'
import type { Produto } from '../types/produto'

const schema = z.object({
  nome: z.string().trim().min(2, 'Indique o nome').max(80, 'Máximo de 80 caracteres'),
  descricao: z.string().trim().max(300, 'Máximo de 300 caracteres'),
  preco: z
    .string()
    .trim()
    .regex(/^\d{1,8}([.,]\d{1,2})?$/, 'Indique o preço em kwanzas, por exemplo 2500')
    .transform((valor) => Number(valor.replace(',', '.')))
    .refine((valor) => valor > 0, 'O preço tem de ser maior do que zero'),
  categoriaId: z.string().min(1, 'Escolha a categoria').transform(Number),
  imageUrl: campos.imagem,
  disponivel: z.boolean(),
})

function FormProduto({ produto, fechar }: { produto?: Produto; fechar: () => void }) {
  const guardar = useGuardar('produtos', produtoService.guardar, produto?.id, fechar)
  const { data: categorias = [] } = useQuery({
    queryKey: ['categorias', 'gestao'],
    queryFn: categoriaService.listar,
  })
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      nome: produto?.nome ?? '',
      descricao: produto?.descricao ?? '',
      preco: produto?.preco ?? '',
      categoriaId: String(produto?.categoriaId ?? ''),
      imageUrl: produto?.imageUrl ?? '',
      disponivel: produto?.disponivel ?? true,
    },
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((dados) => guardar.mutate(dados))} className="space-y-4">
        <Campo control={form.control} name="nome" label="Nome" placeholder="Ex.: Chef Duplo" />
        <Campo
          multilinha
          control={form.control}
          name="descricao"
          label="Descrição (opcional)"
          placeholder="Ex.: dois hambúrgueres, queijo e molho da casa"
        />
        <Campo
          control={form.control}
          name="preco"
          label="Preço (Kz)"
          placeholder="Ex.: 2500"
          inputMode="decimal"
        />
        <FormField
          control={form.control}
          name="categoriaId"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Categoria</FormLabel>
              <Select
                // Volta a montar quando as opções chegam, para mostrar a escolhida.
                key={categorias.length}
                value={field.value}
                onValueChange={field.onChange}
              >
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Escolha a categoria" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {categorias.map(({ id, nome }) => (
                    <SelectItem key={id} value={String(id)}>
                      {nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />
        <Campo
          control={form.control}
          name="imageUrl"
          label="Endereço da imagem"
          placeholder="https://exemplo.com/imagem.png"
          type="url"
        />
        <Interruptor control={form.control} name="disponivel" label="Disponível para encomendar" />
        <BotaoPrincipal type="submit" className="w-full" aCarregar={guardar.isPending}>
          Guardar
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

function ListaProdutos({ editar }: { editar: (produto: Produto) => void }) {
  const [{ page, search }, setFiltros] = useState({ page: 1, search: '' })
  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['produtos', 'gestao', page, search],
    queryFn: () => produtoService.listar(page, search),
    placeholderData: keepPreviousData,
  })

  return (
    <div className="space-y-4">
      <Pesquisa
        etiqueta="Procurar produto"
        onPesquisar={(texto) => setFiltros({ page: 1, search: texto })}
      />
      {isPending ? (
        <ACarregar />
      ) : error ? (
        <ErroAoCarregar erro={error} repetir={refetch} />
      ) : (
        <>
          <Tabela
            registos={data.data}
            nome={(produto) => produto.nome}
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
              { titulo: 'Categoria', valor: ({ categoria }) => categoria.nome },
              { titulo: 'Preço', valor: ({ preco }) => FormatCurrency(preco) },
              {
                titulo: 'Estado',
                valor: ({ disponivel }) => (disponivel ? 'Disponível' : 'Indisponível'),
              },
            ]}
          />
          <Paginacao
            pagination={data.pagination}
            onMudar={(pagina) => setFiltros({ page: pagina, search })}
          />
        </>
      )}
    </div>
  )
}

export function GestaoProdutos() {
  return (
    <Gestao<Produto>
      novo="Novo produto"
      lista={(editar) => <ListaProdutos editar={editar} />}
      formulario={(produto, fechar) => <FormProduto produto={produto} fechar={fechar} />}
    />
  )
}
