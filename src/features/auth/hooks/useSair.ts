'use client'

import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { mensagemErro } from '@/shared/lib/axios'
import { authService } from '../services/authService'

export function useSair() {
  const router = useRouter()

  return async () => {
    try {
      await authService.sair()
      router.push('/')
    } catch (erro) {
      toast.error(mensagemErro(erro, 'Não foi possível sair. Tente novamente.'))
    }
  }
}
