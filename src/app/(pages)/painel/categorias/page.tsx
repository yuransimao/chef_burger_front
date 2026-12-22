import { RequerLogin } from '@/features/auth'
import { GestaoCategorias } from '@/features/cardapio'

export default function PaginaCategorias() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <GestaoCategorias />
    </RequerLogin>
  )
}
