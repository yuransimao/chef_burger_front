import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Ajuda' }

const PERGUNTAS = [
  {
    pergunta: 'Como faço um pedido?',
    resposta:
      'Entre na sua conta, junte os produtos ao carrinho e escolha "Finalizar o pedido". Depois indique a mesa onde está.',
  },
  {
    pergunta: 'Como sei quando o pedido está pronto?',
    resposta:
      'A página Pedidos muda sozinha: Pendente, Em preparo, Pronto e Entregue. Recebe também um aviso enquanto tiver o site aberto.',
  },
  {
    pergunta: 'Posso cancelar um pedido?',
    resposta:
      'Sim, na página Pedidos, enquanto estiver Pendente. Depois de a cozinha começar a prepará-lo já não é possível.',
  },
  {
    pergunta: 'Como reservo uma mesa?',
    resposta:
      'Escolha "Fazer reserva", a data, a hora, a duração e a mesa. O site diz logo se a mesa está livre.',
  },
  {
    pergunta: 'Posso cancelar uma reserva?',
    resposta: 'Sim, na página Reservas, até à hora marcada.',
  },
  {
    pergunta: 'Porque é que o meu pedido foi para outra mesa?',
    resposta: 'Durante uma reserva, os pedidos vão sempre para a mesa que reservou.',
  },
  {
    pergunta: 'Onde ficam os favoritos?',
    resposta:
      'Na sua conta. Aparecem em qualquer telemóvel ou computador onde entrar, e todos os dias dizemos-lhe quais estão disponíveis.',
  },
  {
    pergunta: 'Que notificações recebo?',
    resposta:
      'As mudanças dos seus pedidos, o cancelamento de reservas e os favoritos disponíveis. Estão no sino, no topo do site, e apagam-se ao fim de 90 dias.',
  },
  {
    pergunta: 'Esqueci-me da palavra-passe. E agora?',
    resposta:
      'Na página de login, escolha "Esqueceu-se da palavra-passe?". Enviamos-lhe um email com um código de 6 números para definir uma nova.',
  },
  {
    pergunta: 'Como mudo os meus dados ou a palavra-passe?',
    resposta: 'Na página Perfil. É lá também que pode eliminar a conta.',
  },
]

export default function Ajuda() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Ajuda</h1>
      <div className="divide-y rounded-lg border">
        {PERGUNTAS.map(({ pergunta, resposta }) => (
          <details key={pergunta} className="p-4">
            <summary className="cursor-pointer font-medium">{pergunta}</summary>
            <p className="pt-2 text-sm text-muted-foreground">{resposta}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
