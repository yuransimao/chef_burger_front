'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/shared/components'

const TEMAS = [
  { valor: 'dark', nome: 'Escuro', Icone: Moon },
  { valor: 'light', nome: 'Claro', Icone: Sun },
  { valor: 'system', nome: 'Sistema', Icone: Monitor },
]

export function BotaoTema() {
  const { theme, setTheme } = useTheme()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Mudar o tema"
        className="rounded-sm bg-card p-3 transition hover:bg-accent"
      >
        {/* O servidor não sabe o tema: é o CSS que escolhe o ícone. */}
        <Moon size={18} aria-hidden className="hidden dark:block" />
        <Sun size={18} aria-hidden className="dark:hidden" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          {TEMAS.map(({ valor, nome, Icone }) => (
            <DropdownMenuRadioItem key={valor} value={valor}>
              <Icone aria-hidden />
              {nome}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
