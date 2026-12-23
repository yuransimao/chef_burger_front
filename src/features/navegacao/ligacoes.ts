import {
  Armchair, BookCheck, BookOpenText, CalendarCheck, CalendarDays, ChartColumn, CircleHelp,
  ClipboardList, Hamburger, Heart, ShieldCheck, Tags, User, Users, type LucideIcon,
} from 'lucide-react'

export interface Ligacao {
  href: string
  titulo: string
  icone: LucideIcon
  /** Só aparece a quem entrou na conta. */
  comConta?: boolean
  /** Só aparece ao gestor. */
  soGestor?: boolean
}

export const MENU: Ligacao = { href: '/', titulo: 'Menu', icone: BookOpenText }
export const PEDIDOS: Ligacao = { href: '/pedidos', titulo: 'Os meus pedidos', icone: BookCheck }

export const FAVORITOS: Ligacao = {
  href: '/favoritos',
  titulo: 'Favoritos',
  icone: Heart,
  comConta: true,
}
export const RESERVAS: Ligacao = {
  href: '/reservas',
  titulo: 'As minhas reservas',
  icone: CalendarDays,
}
export const PERFIL: Ligacao = { href: '/perfil', titulo: 'Perfil', icone: User, comConta: true }
export const AJUDA: Ligacao = { href: '/ajuda', titulo: 'Ajuda', icone: CircleHelp }
export const PRIVACIDADE: Ligacao = {
  href: '/privacidade',
  titulo: 'Privacidade',
  icone: ShieldCheck,
}

/** As páginas de quem trabalha no restaurante. */
export const GESTAO: Ligacao[] = [
  { href: '/painel', titulo: 'Pedidos', icone: ClipboardList },
  { href: '/painel/reservas', titulo: 'Reservas', icone: CalendarCheck },
  { href: '/painel/produtos', titulo: 'Produtos', icone: Hamburger, soGestor: true },
  { href: '/painel/categorias', titulo: 'Categorias', icone: Tags, soGestor: true },
  { href: '/painel/mesas', titulo: 'Mesas', icone: Armchair, soGestor: true },
  { href: '/painel/equipa', titulo: 'Equipa', icone: Users, soGestor: true },
  { href: '/painel/relatorios', titulo: 'Relatórios', icone: ChartColumn, soGestor: true },
]
