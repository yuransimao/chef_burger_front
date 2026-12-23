'use client'

import { Fragment, useEffect, useState } from 'react'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { toast } from 'sonner'
import {
  Button, FormControl, FormField, FormItem, FormLabel, FormMessage, InputOTP, InputOTPGroup,
  InputOTPSeparator, InputOTPSlot,
} from '@/shared/components'
import { mensagemErro } from '@/shared/lib/axios'

const ESPERA_SEGUNDOS = 60
const GRUPOS = [[0, 1, 2], [3, 4, 5]]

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
    <div className="space-y-2">
      <FormField
        control={control}
        name={name}
        render={({ field, fieldState }) => (
          <FormItem>
            <FormLabel>Código</FormLabel>
            <FormControl>
              <InputOTP
                {...field}
                maxLength={6}
                pattern={REGEXP_ONLY_DIGITS}
                // Aceita um código colado com espaços ou traços.
                pasteTransformer={(texto) => texto.replace(/\D/g, '')}
                containerClassName="justify-center"
                autoFocus
              >
                {GRUPOS.map((posicoes, grupo) => (
                  <Fragment key={grupo}>
                    {grupo > 0 && <InputOTPSeparator />}
                    <InputOTPGroup>
                      {posicoes.map((posicao) => (
                        <InputOTPSlot
                          key={posicao}
                          index={posicao}
                          aria-invalid={fieldState.invalid}
                          className="h-11 w-9 text-lg sm:w-11"
                        />
                      ))}
                    </InputOTPGroup>
                  </Fragment>
                ))}
              </InputOTP>
            </FormControl>
            <FormMessage className="text-xs" />
          </FormItem>
        )}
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
