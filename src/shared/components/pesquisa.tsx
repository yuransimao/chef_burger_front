'use client'

import { Button, Input } from './ui'

interface PesquisaProps {
  etiqueta: string
  onPesquisar: (texto: string) => void
}

export function Pesquisa({ etiqueta, onPesquisar }: PesquisaProps) {
  return (
    <form
      role="search"
      className="flex max-w-md gap-2"
      onSubmit={(evento) => {
        evento.preventDefault()
        onPesquisar(String(new FormData(evento.currentTarget).get('texto')).trim())
      }}
    >
      <Input name="texto" type="search" aria-label={etiqueta} placeholder={etiqueta} />
      <Button type="submit" variant="outline">
        Procurar
      </Button>
    </form>
  )
}
