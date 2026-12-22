import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DetalheProduto } from '@/features/cardapio'

export const metadata: Metadata = { title: 'Produto' }

export default async function Produto({ params }: PageProps<'/produto/[id]'>) {
  const { id } = await params
  if (!/^[1-9]\d{0,8}$/.test(id)) notFound()

  return <DetalheProduto key={id} id={Number(id)} />
}
