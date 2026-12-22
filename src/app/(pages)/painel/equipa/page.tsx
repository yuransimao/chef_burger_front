import { RequerLogin } from '@/features/auth'
import { GestaoEquipa } from '@/features/equipa'

export default function PaginaEquipa() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <GestaoEquipa />
    </RequerLogin>
  )
}
