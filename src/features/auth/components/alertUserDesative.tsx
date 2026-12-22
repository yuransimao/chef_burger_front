'use client'

import { usePathname, useRouter } from 'next/navigation'
import { Confirmacao } from '@/shared/components'
import { fecharModal } from '@/shared/store/modalSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'

export function AlertUserDesative() {
  const dispatch = useAppDispatch()
  const aberto = useAppSelector((state) => state.modal.aberto === 'login')
  const pathname = usePathname()
  const router = useRouter()

  return (
    <Confirmacao
      aberta={aberto}
      titulo="Login necessário"
      descricao="Entre na sua conta para fazer pedidos e reservar mesas."
      accao="Ir para o login"
      onFechar={() => dispatch(fecharModal())}
      onConfirmar={() => router.push(`/login?voltar=${encodeURIComponent(pathname)}`)}
    />
  )
}
