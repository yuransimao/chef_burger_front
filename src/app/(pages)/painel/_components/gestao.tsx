'use client'

import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import { toast } from 'sonner'
import {
  BotaoPrincipal, Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, FormControl,
  FormField, FormItem, FormLabel, RequerLogin,
} from '@/components'
import { mensagemErro } from '@/lib/axios'

/** Guarda um registo (novo ou existente) e actualiza as listas desse tipo. */
export function useGuardar<T>(
  chave: string,
  guardar: (dto: T, id?: number) => Promise<unknown>,
  id: number | undefined,
  onGuardado: () => void,
) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (dto: T) => guardar(dto, id),
    onSuccess: () => {
      toast.success('Guardado')
      onGuardado()
      return queryClient.invalidateQueries({ queryKey: [chave] })
    },
    onError: (erro) => toast.error(mensagemErro(erro, 'Não foi possível guardar')),
  })
}

interface GestaoProps<T> {
  novo: string
  /** Recebe a função que abre a janela para editar um registo. */
  lista: (editar: (registo: T) => void) => React.ReactNode
  formulario: (registo: T | undefined, fechar: () => void) => React.ReactNode
}

/** Página de gestão: botão para criar, lista e janela com o formulário. */
export function Gestao<T>({ novo, lista, formulario }: GestaoProps<T>) {
  const [aberto, setAberto] = useState<{ registo?: T } | null>(null)
  const fechar = () => setAberto(null)

  return (
    <RequerLogin papeis={['GESTOR']}>
      <div className="space-y-4">
        <BotaoPrincipal onClick={() => setAberto({})}>{novo}</BotaoPrincipal>
        {lista((registo) => setAberto({ registo }))}
      </div>
      <Dialog open={!!aberto} onOpenChange={(abrir) => !abrir && fechar()}>
        <DialogContent className="max-h-[95svh] overflow-y-auto sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{aberto?.registo ? 'Editar' : novo}</DialogTitle>
            <DialogDescription>As mudanças aparecem logo no site.</DialogDescription>
          </DialogHeader>
          {aberto && formulario(aberto.registo, fechar)}
        </DialogContent>
      </Dialog>
    </RequerLogin>
  )
}

interface InterruptorProps<T extends FieldValues, S> {
  control: Control<T, unknown, S>
  name: FieldPath<T>
  label: string
}

export function Interruptor<T extends FieldValues, S>({ control, name, label }: InterruptorProps<T, S>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex items-center gap-3">
          <FormControl>
            <input
              type="checkbox"
              ref={field.ref}
              checked={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              className="size-4 accent-red-600"
            />
          </FormControl>
          <FormLabel>{label}</FormLabel>
        </FormItem>
      )}
    />
  )
}
