# Chef Burger — frontend

Site do restaurante Chef Burger: cardápio, carrinho, pedidos acompanhados em tempo real, reserva de mesas e painel de gestão. Usa a API do repositório `chef_burger_backend`.

**Tecnologias:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Redux Toolkit, TanStack Query, React Hook Form, Zod e Socket.IO.

## Correr no computador

É preciso Node.js 22 ou mais recente e o backend a correr em `http://localhost:3001`.

```bash
npm install
cp .env.example .env.local
npm run dev
```

O site abre em http://localhost:3000.

## Configuração

| Variável | Para que serve |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Endereço do backend, sem barra no fim. Por omissão, `http://localhost:3001` em desenvolvimento e o servidor do Render em produção. |

O valor é lido durante o `build`: depois de o mudar é preciso voltar a publicar. O endereço do site tem de estar em `FRONTEND_URL`, no backend, para o tempo real funcionar.

## Comandos

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` e `npm start` | Versão de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | Verificação de tipos |

## Como está organizado

- `src/app/(pages)` — páginas. O painel está em `painel/`.
- `src/components` — componentes partilhados. `ui/` são os do shadcn/ui.
- `src/services` — chamadas à API, uma por recurso.
- `src/hooks` — dados do servidor (TanStack Query), sessão e tempo real.
- `src/store` — carrinho, utilizador e janelas abertas (Redux).
- `src/helps` — formatação, datas e regras de validação.

## Sessão

O navegador chama sempre `/api/...`, que o Next.js encaminha para o backend. A sessão fica num cookie `httpOnly`; o token de acesso, de 15 minutos, fica só em memória e é renovado sozinho.

## Papéis

- **Cliente:** faz pedidos e reservas, e cancela-os.
- **Funcionário:** painel com pedidos em tempo real e reservas.
- **Gestor:** também cardápio, mesas, equipa e relatórios.

O primeiro gestor é criado no backend com `npm run conta -- <email> GESTOR`.
