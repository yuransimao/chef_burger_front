import { format } from 'date-fns'
import { pt } from 'date-fns/locale'

export const formatarDataHora = (dataHora: string) =>
  format(new Date(dataHora), "d 'de' MMMM 'de' yyyy 'às' HH:mm", { locale: pt })

export const formatarDataCurta = (dataHora: string) =>
  format(new Date(dataHora), 'dd/MM/yyyy HH:mm')
