import { RequerLogin } from '@/features/auth'
import { PainelRelatorios } from '@/features/relatorios'

export default function PaginaRelatorios() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <PainelRelatorios />
    </RequerLogin>
  )
}
