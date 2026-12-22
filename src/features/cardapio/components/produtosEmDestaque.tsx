'use client'

import Autoplay from 'embla-carousel-autoplay'
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious,
} from '@/shared/components'
import { useDestaques } from '../hooks/useProdutos'
import { ProductItem } from './productItem'

/** Se não houver destaques ou falharem, a secção não aparece: não é essencial na página. */
export function ProdutosEmDestaque({ excepto }: { excepto: number }) {
  const { data } = useDestaques()
  const produtos = data?.filter(({ id }) => id !== excepto) ?? []

  if (produtos.length === 0) return null

  return (
    <section aria-labelledby="destaques">
      <Carousel
        opts={{ align: 'start', loop: true }}
        plugins={[Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnInteraction: false })]}
        className="space-y-4"
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id="destaques" className="text-lg font-bold">
            Produtos em destaque
          </h2>
          <div className="flex gap-2">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </div>
        <CarouselContent>
          {produtos.map((produto) => (
            <CarouselItem key={produto.id} className="basis-3/5 sm:basis-2/5 xl:basis-1/3">
              <ProductItem produto={produto} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  )
}
