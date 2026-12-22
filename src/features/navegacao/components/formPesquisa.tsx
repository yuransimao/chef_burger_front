'use client'

import Form from 'next/form'
import { Search } from 'lucide-react'

export function FormPesquisa() {
  return (
    <Form
      action="/search"
      role="search"
      className="flex max-w-xl flex-1 items-center rounded-lg border px-4 transition focus-within:ring focus-within:ring-red-600"
    >
      <input
        name="query"
        type="search"
        aria-label="Procurar no cardápio"
        placeholder="Procurar"
        required
        maxLength={80}
        className="h-11 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
      <button type="submit" aria-label="Procurar" className="p-1 text-destaque hover:text-red-500">
        <Search size={18} />
      </button>
    </Form>
  )
}
