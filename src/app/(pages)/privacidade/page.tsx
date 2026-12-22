import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Privacidade' }

const SECCOES = [
  {
    titulo: 'Que dados guardamos',
    texto:
      'Nome, email, telefone, endereço, reservas, pedidos, produtos favoritos e notificações. A palavra-passe é guardada apenas em forma cifrada irreversível: ninguém no restaurante a consegue ler.',
  },
  {
    titulo: 'Para que servem',
    texto:
      'Para preparar os seus pedidos, guardar a sua mesa e contactá-lo se houver algum problema. Com os favoritos, dizemos-lhe o que há em cada dia. Os relatórios de vendas não incluem nomes nem contactos.',
  },
  {
    titulo: 'Quem os vê',
    texto:
      'Só a equipa do restaurante. O nome e o telefone aparecem nos pedidos e nas reservas. Não vendemos os seus dados. O serviço de email Brevo só recebe o seu nome e email quando pede para recuperar a palavra-passe.',
  },
  {
    titulo: 'Cookies',
    texto:
      'Usamos um único cookie, necessário para manter a sua sessão aberta durante 30 dias. O carrinho, o tema escolhido e uma cópia dos favoritos ficam guardados no seu navegador.',
  },
]

export default function Privacidade() {
  return (
    <article className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Política de privacidade</h1>
      {SECCOES.map(({ titulo, texto }) => (
        <section key={titulo} className="space-y-2">
          <h2 className="font-semibold">{titulo}</h2>
          <p className="text-sm text-muted-foreground">{texto}</p>
        </section>
      ))}
      <section className="space-y-2">
        <h2 className="font-semibold">Os seus direitos</h2>
        <p className="text-sm text-muted-foreground">
          Pode ver, corrigir e eliminar os seus dados em qualquer altura no{' '}
          <Link href="/perfil" className="underline">
            seu perfil
          </Link>
          .
        </p>
      </section>
    </article>
  )
}
