import { Loader2 } from 'lucide-react'
import { cn } from '@/shared/lib/utils'
import { Button } from './ui'

interface BotaoPrincipalProps extends React.ComponentProps<typeof Button> {
  aCarregar?: boolean
}

/** Botão vermelho das acções principais. */
export function BotaoPrincipal({
  aCarregar = false, disabled, className, children, ...props
}: BotaoPrincipalProps) {
  return (
    <Button
      {...props}
      disabled={disabled || aCarregar}
      className={cn('bg-red-600 text-white hover:bg-red-700', className)}
    >
      {aCarregar ? (
        <>
          <Loader2 className="animate-spin" />
          {children}
        </>
      ) : (
        children
      )}
    </Button>
  )
}
