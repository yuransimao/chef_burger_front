interface AvisoCodigoProps {
  email: string
  /** Na recuperação não se diz se o email tem conta. */
  seExistir?: boolean
}

export function AvisoCodigo({ email, seExistir }: AvisoCodigoProps) {
  return (
    <div role="status" className="space-y-2 text-sm text-muted-foreground">
      <p>
        {seExistir ? 'Se existir uma conta com o email ' : 'Enviámos um código de 6 números para '}
        <strong className="break-words text-foreground">{email}</strong>
        {seExistir && ', vai receber um código de 6 números'}. Funciona durante 10 minutos. Se não o
        encontrar, veja no spam.
      </p>
      {process.env.NODE_ENV === 'development' && (
        <p>Em desenvolvimento não sai nenhum email: o código está na consola do backend.</p>
      )}
    </div>
  )
}
