'use client'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/shared/components'
import { fecharModal } from '@/shared/store/modalSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { AJUDA, FAVORITOS, GESTAO, type Ligacao, PERFIL, PRIVACIDADE, RESERVAS } from '../ligacoes'
import { ItemMenu, ItemSessao } from './itemMenu'

interface MenuInferiorProps {
  modal: 'mais' | 'gestao'
  titulo: string
  descricao: string
  ligacoes: Ligacao[]
  comSessao?: boolean
}

function MenuInferior({ modal, titulo, descricao, ligacoes, comSessao }: MenuInferiorProps) {
  const aberto = useAppSelector((state) => state.modal.aberto === modal)
  const dispatch = useAppDispatch()
  const fechar = () => dispatch(fecharModal())

  return (
    <Sheet open={aberto} onOpenChange={(abrir) => !abrir && fechar()}>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>{titulo}</SheetTitle>
          <SheetDescription className="sr-only">{descricao}</SheetDescription>
        </SheetHeader>
        <nav aria-label={titulo} className="px-2 pb-6">
          {ligacoes.map((ligacao) => (
            <ItemMenu key={ligacao.href} ligacao={ligacao} onEscolher={fechar} />
          ))}
          {comSessao && <ItemSessao onEscolher={fechar} />}
        </nav>
      </SheetContent>
    </Sheet>
  )
}

/** As opções que não cabem na barra do telemóvel. */
export function MenuMais() {
  return (
    <MenuInferior
      modal="mais"
      titulo="Mais opções"
      descricao="Outras páginas do site"
      ligacoes={[FAVORITOS, RESERVAS, PERFIL, AJUDA, PRIVACIDADE]}
      comSessao
    />
  )
}

/** As páginas de gestão, no telemóvel. */
export function MenuGestao() {
  return (
    <MenuInferior
      modal="gestao"
      titulo="Gestão"
      descricao="Páginas de quem trabalha no restaurante"
      ligacoes={GESTAO}
    />
  )
}
