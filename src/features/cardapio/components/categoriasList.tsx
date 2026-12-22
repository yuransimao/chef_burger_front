'use client'

import { Imagem } from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { useCategoriasAtivas } from '../hooks/useCategoriasAtivas'

interface CategoriasListProps {
  selecionada: number | null
  onSelecionar: (id: number | null) => void
}

export function CategoriasList({ selecionada, onSelecionar }: CategoriasListProps) {
  const { data: categorias, isPending, isError } = useCategoriasAtivas()

  if (isPending) {
    return (
      <div className="flex gap-4" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-24 w-24 animate-pulse rounded-sm bg-card" />
        ))}
      </div>
    )
  }
  if (isError) return <p className="text-sm text-destaque">Erro ao carregar categorias.</p>

  const opcao = (id: number | null, nome: string, icone: React.ReactNode) => (
    <button
      key={id ?? 'todos'}
      type="button"
      aria-pressed={selecionada === id}
      onClick={() => onSelecionar(id)}
      className={cn(
        'flex min-w-24 flex-col items-center justify-center gap-2 rounded-sm p-4 text-sm font-semibold transition-colors',
        selecionada === id ? 'bg-red-700/20 dark:bg-red-700/40' : 'bg-card hover:bg-red-700/10 dark:hover:bg-red-700/20',
      )}
    >
      <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-full">
        {icone}
      </span>
      {nome}
    </button>
  )

  return (
    <div role="group" aria-label="Categorias" className="flex gap-4 overflow-x-auto p-1">
      {opcao(null, 'Todos', <span aria-hidden>🍽️</span>)}
      {categorias.map((categoria) =>
        opcao(
          categoria.id,
          categoria.nome,
          <Imagem src={categoria.imageUrl} alt="" sizes="32px" className="object-contain" />,
        ),
      )}
    </div>
  )
}
