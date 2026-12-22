import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from './ui'

interface ConfirmacaoProps {
  aberta: boolean
  titulo: string
  descricao: string
  accao: string
  onConfirmar: () => void
  onFechar: () => void
}

export function Confirmacao({
  aberta, titulo, descricao, accao, onConfirmar, onFechar,
}: ConfirmacaoProps) {
  return (
    <AlertDialog open={aberta} onOpenChange={(abrir) => !abrir && onFechar()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{titulo}</AlertDialogTitle>
          <AlertDialogDescription>{descricao}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Voltar</AlertDialogCancel>
          <AlertDialogAction className="bg-red-600 text-white hover:bg-red-700" onClick={onConfirmar}>
            {accao}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
