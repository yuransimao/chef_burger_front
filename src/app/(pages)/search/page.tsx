import type { Metadata } from 'next'
import { ProdutosList } from '@/components/produtosList'

export const metadata: Metadata = { title: 'Pesquisa' }

export default async function Search({ searchParams }: PageProps<'/search'>) {
  const { query } = await searchParams
  const search = (Array.isArray(query) ? query[0] : query)?.trim() ?? ''

  return (
    <div className="space-y-4">
      <h1 className="text-sm font-medium">
        {search ? 'Pesquisou por: ' : 'Escreva algo para pesquisar no cardápio.'}
        <span className="font-bold text-red-400">{search}</span>
      </h1>
      {search && <ProdutosList key={search} filters={{ search }} />}
    </div>
  )
}
