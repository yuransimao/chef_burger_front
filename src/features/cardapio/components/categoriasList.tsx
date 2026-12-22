'use client'

import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, Imagem,
} from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { useCategoriasAtivas } from '../hooks/useCategoriasAtivas'

const TITULO = 'Escolha uma categoria'

interface CategoriasListProps {
  selecionada: number | null
  onSelecionar: (id: number | null) => void
}

export function CategoriasList({ selecionada, onSelecionar }: CategoriasListProps) {
  const { data: categorias, isPending, isError } = useCategoriasAtivas()

  if (isPending) {
    return (
      <div className="space-y-4">
        <h2 className="flex min-h-8 items-center font-semibold">{TITULO}</h2>
        <div className="flex gap-4 overflow-hidden" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-24 w-24 shrink-0 animate-pulse rounded-sm bg-card" />
          ))}
        </div>
      </div>
    )
  }
  if (isError) {
    return (
      <div className="space-y-4">
        <h2 className="flex min-h-8 items-center font-semibold">{TITULO}</h2>
        <p className="text-sm text-destaque">Erro ao carregar categorias.</p>
      </div>
    )
  }

  const opcao = (id: number | null, nome: string, icone: React.ReactNode) => (
    <CarouselItem key={id ?? 'todos'} role="presentation" aria-roledescription={undefined} className="basis-auto">
      <button
        type="button"
        aria-pressed={selecionada === id}
        onClick={() => onSelecionar(id)}
        className={cn(
          'flex h-full min-w-24 flex-col items-center justify-center gap-2 rounded-sm p-4 text-sm font-semibold transition-colors focus-visible:-outline-offset-2',
          selecionada === id ? 'bg-red-700/20 dark:bg-red-700/40' : 'bg-card hover:bg-red-700/10 dark:hover:bg-red-700/20',
        )}
      >
        <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-full">
          {icone}
        </span>
        {nome}
      </button>
    </CarouselItem>
  )

  return (
    <Carousel
      aria-labelledby="categorias"
      opts={{ align: 'start', slidesToScroll: 'auto' }}
      className="space-y-4"
    >
      <div className="flex min-h-8 items-center justify-between gap-4">
        <h2 id="categorias" className="font-semibold">
          {TITULO}
        </h2>
        {/* Se as categorias couberem todas, não há para onde andar e os botões não aparecem. */}
        <div className="hidden gap-2 has-[button:enabled]:flex">
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
      </div>
      <CarouselContent role="group" aria-label="Categorias">
        {opcao(null, 'Todos', <span aria-hidden>🍽️</span>)}
        {categorias.map((categoria) =>
          opcao(
            categoria.id,
            categoria.nome,
            <Imagem src={categoria.imageUrl} alt="" sizes="32px" className="object-contain" />,
          ),
        )}
      </CarouselContent>
    </Carousel>
  )
}
