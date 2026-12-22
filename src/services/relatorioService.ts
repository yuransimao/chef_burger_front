import { api } from '@/lib/axios'
import type { Resumo } from '@/interface/relatorio.interface'

export interface ExportacaoDto {
  tipo: 'pedidos' | 'reservas'
  formato: 'csv' | 'json'
  dias: number
}

export const relatorioService = {
  async resumo(dias: number): Promise<Resumo> {
    const { data } = await api.get<Resumo>('/relatorios/resumo', { params: { dias } })
    return data
  },

  async exportar(params: ExportacaoDto) {
    const { data } = await api.get<Blob>('/relatorios/exportar', {
      params,
      responseType: 'blob',
    })
    const url = URL.createObjectURL(data)
    const ligacao = document.createElement('a')
    ligacao.href = url
    ligacao.download = `${params.tipo}.${params.formato}`
    ligacao.click()
    URL.revokeObjectURL(url)
  },
}
