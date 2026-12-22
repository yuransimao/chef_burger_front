import { BtnSignIn } from '@/features/auth'
import { SinoNotificacoes } from '@/features/notificacoes'
import { BotaoTema } from './botaoTema'
import { FormPesquisa } from './formPesquisa'

export function Header() {
  return (
    <header className="fixed top-0 right-0 z-30 w-full bg-background lg:w-[calc(100%-14rem)]">
      <div className="flex h-20 items-center justify-between gap-4 px-4 md:px-8">
        <FormPesquisa />
        <div className="flex items-center gap-2">
          <BotaoTema />
          <SinoNotificacoes />
          <BtnSignIn />
        </div>
      </div>
    </header>
  )
}
