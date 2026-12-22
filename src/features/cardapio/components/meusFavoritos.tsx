'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { ACarregar, Aviso, BotaoPrincipal, ErroAoCarregar } from '@/shared/components'
import { useFavoritos, useTodosProdutos } from '../hooks/useFavoritos'
import { ProductItem } from './productItem'

export function MeusFavoritos() {
  const { ids } = useFavoritos()
  const { data: produtos, isPending, error, refetch } = useTodosProdutos()

  if (isPending) return <ACarregar />
  if (error) return <ErroAoCarregar erro={error} repetir={refetch} />

  const favoritos = produtos.filter(({ id }) => ids.includes(id))

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Os meus favoritos</h1>
      {favoritos.length === 0 ? (
        <Aviso icon={Heart} titulo="Ainda não tem favoritos">
          <p>Toque no coração de um produto para o guardar aqui.</p>
          <BotaoPrincipal asChild>
            <Link href="/">Ver o menu</Link>
          </BotaoPrincipal>
        </Aviso>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6 xl:grid-cols-4">
          {favoritos.map((produto) => (
            <ProductItem key={produto.id} produto={produto} />
          ))}
        </div>
      )}
    </div>
  )
}
