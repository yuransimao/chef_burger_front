'use client'

import { useState } from 'react'
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  ACarregar, Confirmacao, ErroAoCarregar, Pesquisa, RequerLogin, Select, SelectContent, SelectItem,
  SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components'
import { useAuth } from '@/hooks'
import type { Cliente, Papel } from '@/interface/cliente.interface'
import { mensagemErro } from '@/lib/axios'
import { clienteService } from '@/services/clienteService'

const PAPEIS: Record<Papel, string> = {
  CLIENTE: 'Cliente',
  FUNCIONARIO: 'Funcionário',
  GESTOR: 'Gestor',
}

function Equipa() {
  const { cliente: eu } = useAuth()
  const queryClient = useQueryClient()
  const [pesquisa, setPesquisa] = useState('')
  const [mudanca, setMudanca] = useState<{ pessoa: Cliente; papel: Papel } | null>(null)

  const { data, isPending, error, refetch } = useQuery({
    queryKey: ['clientes', pesquisa],
    queryFn: () => clienteService.listar(pesquisa),
    placeholderData: keepPreviousData,
  })
  const mudarPapel = useMutation({
    mutationFn: clienteService.mudarPapel,
    onSuccess: ({ nome, papel }) => toast.success(`${nome} passou a ${PAPEIS[papel].toLowerCase()}`),
    onError: (erro) => toast.error(mensagemErro(erro, 'Não foi possível mudar o papel')),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['clientes'] }),
  })

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Os funcionários gerem pedidos e reservas. Os gestores também mudam o cardápio, as mesas e a
        equipa.
      </p>
      <Pesquisa etiqueta="Procurar por nome ou email" onPesquisar={setPesquisa} />
      {isPending ? (
        <ACarregar />
      ) : error ? (
        <ErroAoCarregar erro={error} repetir={refetch} />
      ) : (
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Papel</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((pessoa) => (
                <TableRow key={pessoa.id}>
                  <TableCell>{pessoa.nome}</TableCell>
                  <TableCell>{pessoa.email}</TableCell>
                  <TableCell>
                    <Select
                      value={pessoa.papel}
                      disabled={pessoa.id === eu?.id || mudarPapel.isPending}
                      onValueChange={(papel) => setMudanca({ pessoa, papel: papel as Papel })}
                    >
                      <SelectTrigger aria-label={`Papel de ${pessoa.nome}`} className="w-36">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(PAPEIS).map(([valor, texto]) => (
                          <SelectItem key={valor} value={valor}>
                            {texto}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <Confirmacao
        aberta={!!mudanca}
        titulo="Mudar o papel?"
        descricao={
          mudanca ? `${mudanca.pessoa.nome} passa a ${PAPEIS[mudanca.papel].toLowerCase()}.` : ''
        }
        accao="Mudar"
        onFechar={() => setMudanca(null)}
        onConfirmar={() =>
          mudanca && mudarPapel.mutate({ id: mudanca.pessoa.id, papel: mudanca.papel })
        }
      />
    </div>
  )
}

export default function PaginaEquipa() {
  return (
    <RequerLogin papeis={['GESTOR']}>
      <Equipa />
    </RequerLogin>
  )
}
