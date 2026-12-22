'use client'

import type { Control, FieldPath, FieldValues } from 'react-hook-form'
import {
  FormControl, FormField, FormItem, FormLabel, FormMessage, Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue,
} from '@/shared/components'
import { useMesasDisponiveis } from '../hooks/useMesasDisponiveis'

interface SelectMesaProps<T extends FieldValues, S> {
  control: Control<T, unknown, S>
  name: FieldPath<T>
}

/** O valor do campo é o id da mesa, em texto. */
export function SelectMesa<T extends FieldValues, S>({ control, name }: SelectMesaProps<T, S>) {
  const { data: mesas = [], isPending, isError } = useMesasDisponiveis()

  let indicacao = 'Selecione uma mesa'
  if (isPending) indicacao = 'A carregar mesas...'
  else if (isError) indicacao = 'Erro ao carregar mesas'
  else if (mesas.length === 0) indicacao = 'Nenhuma mesa disponível'

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>Mesa</FormLabel>
          <Select value={field.value} onValueChange={field.onChange} disabled={mesas.length === 0}>
            <FormControl>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={indicacao} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {mesas.map((mesa) => (
                <SelectItem key={mesa.id} value={String(mesa.id)}>
                  Mesa {mesa.numero} · {mesa.capacidade} pessoas
                  {mesa.localizacao && ` · ${mesa.localizacao}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage className="text-xs" />
        </FormItem>
      )}
    />
  )
}
