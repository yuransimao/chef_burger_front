import { RequerLogin } from '@/features/auth'
import { GestaoMesas } from '@/features/mesas'

export default function PaginaMesas() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <GestaoMesas />
    </RequerLogin>
  )
}
