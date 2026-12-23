'use client'

import { useEffect, useState } from 'react'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { KeyRound } from 'lucide-react'
import { toast } from 'sonner'
import { Button, Campo } from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'

const ESPERA_SEGUNDOS = 60

interface CampoCodigoProps<T extends FieldValues, S> {
  control: Control<T, unknown, S>
  name: FieldPath<T>
  pedirCodigo: () => Promise<unknown>
}

/** Campo do código recebido por email, com o botão para pedir outro. */
export function CampoCodigo<T extends FieldValues, S>({
  control, name, pedirCodigo,
}: CampoCodigoProps<T, S>) {
  // Quando este campo aparece, acabou de ser enviado um código.
  const [espera, setEspera] = useState(ESPERA_SEGUNDOS)

  useEffect(() => {
    if (espera === 0) return
    const relogio = setTimeout(() => setEspera(espera - 1), 1000)
    return () => clearTimeout(relogio)
  }, [espera])

  async function reenviar() {
    setEspera(ESPERA_SEGUNDOS)
    try {
      await pedirCodigo()
      toast.success('Enviámos um código novo. O anterior deixou de funcionar.')
    } catch (erro) {
      toast.error(mensagemErro(erro, 'Não foi possível enviar o código'))
    }
  }

  return (
    <div className="space-y-1">
      <Campo
        control={control}
        name={name}
        label="Código"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="6 números"
        icon={<KeyRound />}
        autoFocus
      />
      <Button
        type="button"
        variant="link"
        className="h-auto p-0 text-sm font-normal text-muted-foreground"
        disabled={espera > 0}
        onClick={reenviar}
      >
        {espera > 0 ? `Pedir outro código dentro de ${espera} s` : 'Pedir outro código'}
      </Button>
    </div>
  )
}
