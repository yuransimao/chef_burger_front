import {
  BookCheck, BookOpenText, CalendarDays, CircleHelp, Heart, ShieldCheck, User, type LucideIcon,
} from 'lucide-react'

export interface Ligacao {
  href: string
  titulo: string
  icone: LucideIcon
  /** Só aparece a quem entrou na conta. */
  comConta?: boolean
}

export const MENU: Ligacao = { href: '/', titulo: 'Menu', icone: BookOpenText }
export const PEDIDOS: Ligacao = { href: '/pedidos', titulo: 'Pedidos', icone: BookCheck }

export const FAVORITOS: Ligacao = {
  href: '/favoritos',
  titulo: 'Favoritos',
  icone: Heart,
  comConta: true,
}
export const RESERVAS: Ligacao = { href: '/reservas', titulo: 'Reservas', icone: CalendarDays }
export const PERFIL: Ligacao = { href: '/perfil', titulo: 'Perfil', icone: User, comConta: true }
export const AJUDA: Ligacao = { href: '/ajuda', titulo: 'Ajuda', icone: CircleHelp }
export const PRIVACIDADE: Ligacao = {
  href: '/privacidade',
  titulo: 'Privacidade',
  icone: ShieldCheck,
}
