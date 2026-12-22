'use client'

import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { format, startOfToday } from 'date-fns'
import { pt } from 'date-fns/locale'
import { CalendarIcon } from 'lucide-react'
import { z } from 'zod'
import { SelectMesa } from '@/features/mesas'
import {
  BotaoPrincipal, Button, Calendar, Campo, Dialog, DialogContent, DialogDescription, DialogHeader,
  DialogTitle, Form, FormControl, FormField, FormItem, FormLabel, FormMessage, Popover,
  PopoverContent, PopoverTrigger, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
  TimeInput,
} from '@/shared/components'
import { cn } from '@/shared/lib/utils'
import { fecharModal } from '@/shared/store/modalSlice'
import { formatarDuracao } from '@/shared/utils/formatarDuracao'
import { campos } from '@/shared/utils/validacao'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { useCriarReserva, useDisponibilidade } from '../hooks/useReservas'

const DURACOES = [30, 60, 90, 120, 180, 240]
const HORA = /^([01]\d|2[0-3]):[0-5]\d$/

function juntarDataHora(data: Date, hora: string) {
  const [horas, minutos] = hora.split(':').map(Number)
  const resultado = new Date(data)
  resultado.setHours(horas, minutos, 0, 0)
  return resultado
}

const schema = z
  .object({
    data: z.date({ error: 'Escolha a data' }),
    hora: z.string().regex(HORA, 'Indique a hora, por exemplo 19:30'),
    duracao: z.string(),
    mesa: z.string().min(1, 'Selecione uma mesa'),
    observacoes: campos.observacoes,
  })
  .refine(({ data, hora }) => juntarDataHora(data, hora) > new Date(), {
    path: ['hora'],
    error: 'Escolha uma hora que ainda não passou',
  })

function Disponibilidade({ estado }: { estado: ReturnType<typeof useDisponibilidade> }) {
  if (estado.isLoading) return <p className="text-sm text-muted-foreground">A verificar a mesa...</p>
  if (estado.isError) {
    return <p className="text-sm text-destaque">Não foi possível verificar a disponibilidade.</p>
  }
  if (!estado.data) return null
  return estado.data.disponivel ? (
    <p className="text-sm text-green-700 dark:text-green-400">✓ Mesa disponível</p>
  ) : (
    <p className="text-sm text-destaque">✗ Mesa ocupada neste horário. Escolha outra mesa ou hora.</p>
  )
}

function FormReserva() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const criarReserva = useCriarReserva()
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { hora: '', duracao: '60', mesa: '', observacoes: '' },
  })

  const valores = useWatch({ control: form.control })
  const preenchido = schema.safeParse({ ...valores, observacoes: '' })
  const disponibilidade = useDisponibilidade(
    preenchido.success
      ? {
          mesaId: Number(preenchido.data.mesa),
          dataHora: juntarDataHora(preenchido.data.data, preenchido.data.hora).toISOString(),
          duracao: Number(preenchido.data.duracao),
        }
      : null,
  )

  const enviar = form.handleSubmit(({ data, hora, duracao, mesa, observacoes }) =>
    criarReserva.mutate(
      {
        mesaId: Number(mesa),
        dataHora: juntarDataHora(data, hora).toISOString(),
        duracao: Number(duracao),
        observacoes: observacoes || undefined,
      },
      {
        onSuccess: () => {
          dispatch(fecharModal())
          router.push('/reservas')
        },
      },
    ),
  )

  return (
    <Form {...form}>
      <form onSubmit={enviar} className="space-y-5">
        <FormField
          control={form.control}
          name="data"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Data</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      className={cn(
                        'w-full justify-between font-normal',
                        !field.value && 'text-muted-foreground',
                      )}
                    >
                      {field.value
                        ? format(field.value, "d 'de' MMMM 'de' yyyy", { locale: pt })
                        : 'Escolha a data'}
                      <CalendarIcon className="opacity-50" aria-hidden />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    locale={pt}
                    disabled={{ before: startOfToday() }}
                  />
                </PopoverContent>
              </Popover>
              <FormMessage className="text-xs" />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 items-start gap-3">
          <FormField
            control={form.control}
            name="hora"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hora</FormLabel>
                <FormControl>
                  <TimeInput {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="duracao"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duração</FormLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <FormControl>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {DURACOES.map((minutos) => (
                      <SelectItem key={minutos} value={String(minutos)}>
                        {formatarDuracao(minutos)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        <SelectMesa control={form.control} name="mesa" />
        <Campo
          multilinha
          control={form.control}
          name="observacoes"
          label="Observações (opcional)"
          placeholder="Ex.: cadeira para bebé"
        />
        <div aria-live="polite">
          <Disponibilidade estado={disponibilidade} />
        </div>
        <BotaoPrincipal
          type="submit"
          className="w-full"
          aCarregar={criarReserva.isPending}
          disabled={disponibilidade.data?.disponivel === false}
        >
          Fazer reserva
        </BotaoPrincipal>
      </form>
    </Form>
  )
}

export function DialogReserva() {
  const aberto = useAppSelector((state) => state.modal.aberto === 'reserva')
  const dispatch = useAppDispatch()

  return (
    <Dialog open={aberto} onOpenChange={(abrir) => !abrir && dispatch(fecharModal())}>
      <DialogContent className="max-h-[95svh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Fazer reserva</DialogTitle>
          <DialogDescription>Escolha a data, a hora e a mesa.</DialogDescription>
        </DialogHeader>
        <FormReserva />
      </DialogContent>
    </Dialog>
  )
}
