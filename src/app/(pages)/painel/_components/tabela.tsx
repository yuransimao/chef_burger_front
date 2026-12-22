import {
  Button, Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components'

interface TabelaProps<T> {
  registos: T[]
  colunas: { titulo: string; valor: (registo: T) => React.ReactNode }[]
  nome: (registo: T) => string
  onEditar: (registo: T) => void
}

export function Tabela<T extends { id: number }>({ registos, colunas, nome, onEditar }: TabelaProps<T>) {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {colunas.map(({ titulo }) => (
              <TableHead key={titulo}>{titulo}</TableHead>
            ))}
            <TableHead>
              <span className="sr-only">Acções</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {registos.map((registo) => (
            <TableRow key={registo.id}>
              {colunas.map(({ titulo, valor }) => (
                <TableCell key={titulo}>{valor(registo)}</TableCell>
              ))}
              <TableCell className="text-right">
                <Button
                  size="sm"
                  variant="outline"
                  aria-label={`Editar ${nome(registo)}`}
                  onClick={() => onEditar(registo)}
                >
                  Editar
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
