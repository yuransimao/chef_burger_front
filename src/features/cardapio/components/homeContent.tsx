'use client'

import { useState } from 'react'
import { CategoriasList } from './categoriasList'
import { ProdutosList } from './produtosList'
import { PromoBanner } from './promoBanner'

export function HomeContent() {
  const [categoriaId, setCategoriaId] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      <h1 className="sr-only">Cardápio do Chef Burger</h1>
      <PromoBanner />
      <section className="space-y-4">
        <h2 className="font-semibold">Escolha uma categoria</h2>
        <CategoriasList selecionada={categoriaId} onSelecionar={setCategoriaId} />
      </section>
      <section className="space-y-4">
        <h2 className="font-semibold">Menu</h2>
        <ProdutosList key={categoriaId} filters={categoriaId ? { categoriaId } : {}} />
      </section>
    </div>
  )
}
