'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from '@/features/auth'
import { cn } from '@/shared/lib/utils'

const PAGINAS = [
  { href: '/painel', titulo: 'Pedidos', soGestor: false },
  { href: '/painel/reservas', titulo: 'Reservas', soGestor: false },
  { href: '/painel/produtos', titulo: 'Produtos', soGestor: true },
  { href: '/painel/categorias', titulo: 'Categorias', soGestor: true },
  { href: '/painel/mesas', titulo: 'Mesas', soGestor: true },
  { href: '/painel/equipa', titulo: 'Equipa', soGestor: true },
  { href: '/painel/relatorios', titulo: 'Relatórios', soGestor: true },
]

export function NavPainel() {
  const pathname = usePathname()
  const { cliente } = useAuth()

  return (
    <nav aria-label="Painel" className="flex gap-1 overflow-x-auto border-b">
      {PAGINAS.filter(({ soGestor }) => !soGestor || cliente?.papel === 'GESTOR').map(
        ({ href, titulo }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className={cn(
              'border-b-2 px-3 py-2 text-sm whitespace-nowrap',
              pathname === href
                ? 'border-red-500 font-semibold'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            {titulo}
          </Link>
        ),
      )}
    </nav>
  )
}
