'use client'

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/shared/components'
import { fecharModal } from '@/shared/store/modalSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { AJUDA, FAVORITOS, PERFIL, PRIVACIDADE, RESERVAS } from '../ligacoes'
import { ItemMenu, ItemSessao } from './itemMenu'

/** As opções que não cabem na barra do telemóvel. */
export function MenuMais() {
  const aberto = useAppSelector((state) => state.modal.aberto === 'mais')
  const dispatch = useAppDispatch()
  const fechar = () => dispatch(fecharModal())

  return (
    <Sheet open={aberto} onOpenChange={(abrir) => !abrir && fechar()}>
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Mais opções</SheetTitle>
          <SheetDescription className="sr-only">Outras páginas do site</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mais opções" className="px-2 pb-6">
          {[FAVORITOS, RESERVAS, PERFIL, AJUDA, PRIVACIDADE].map((ligacao) => (
            <ItemMenu key={ligacao.href} ligacao={ligacao} onEscolher={fechar} />
          ))}
          <ItemSessao onEscolher={fechar} />
        </nav>
      </SheetContent>
    </Sheet>
  )
}
