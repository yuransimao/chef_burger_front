import { RequerLogin } from '@/features/auth'
import { GestaoProdutos } from '@/features/cardapio'

export default function PaginaProdutos() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <GestaoProdutos />
    </RequerLogin>
  )
}
