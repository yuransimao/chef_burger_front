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

O código segue uma arquitectura conduzida por funcionalidades: tudo o que serve uma funcionalidade está na mesma pasta.

| Pasta | O que tem |
| --- | --- |
| `src/app` | Rotas do Next.js. As páginas são curtas: só escolhem o que mostrar e quem pode ver. |
| `src/features` | Uma pasta por funcionalidade. |
| `src/shared` | O que não pertence a nenhuma: componentes base (`components/ui` são os do shadcn/ui), cliente da API, formatação e validação. |
| `src/store` | Junta os estados das funcionalidades numa só store do Redux. |
| `src/providers` | Contextos globais (Redux e TanStack Query). |

As funcionalidades são `auth`, `perfil`, `cardapio` (produtos, categorias e favoritos), `carrinho`, `mesas`, `reservas`, `pedidos`, `notificacoes`, `equipa`, `relatorios` e `navegacao`. Cada uma tem só as subpastas de que precisa:

```
features/pedidos/
  components/   ecrãs e peças
  hooks/        dados do servidor
  services/     chamadas à API
  types/        tipos
  utils/        regras e filtros
  index.ts      o que as outras funcionalidades podem usar
```

Regras, verificadas pelo ESLint:

- `app` usa `features`, e `features` usa `shared`. Nunca ao contrário.
- Uma funcionalidade só usa outra através do `index.ts` dela, sem dependências circulares.

## Sessão

O navegador chama sempre `/api/...`, que o Next.js encaminha para o backend. A sessão fica num cookie `httpOnly`; o token de acesso, de 15 minutos, fica só em memória e é renovado sozinho.

## Tema

O botão do header muda entre escuro (padrão), claro e o do sistema, com `next-themes`. As cores são variáveis em `src/app/styles/globals.css`: `:root` é o tema escuro e `.light` o claro. Para textos e ícones vermelhos use `text-destaque`, que muda com o tema.

## Tempo real e notificações

`src/app/_hooks/useTempoReal.ts` mantém uma só ligação Socket.IO. Quando chega um pedido ou uma notificação, manda actualizar as listas dessa funcionalidade.

Os favoritos ficam na conta, com uma cópia no navegador. As mudanças feitas sem ligação ficam pendentes e seguem quando ela voltar.

## Papéis

- **Cliente:** faz pedidos e reservas, e cancela-os.
- **Funcionário:** grupo "Gestão" na barra lateral, com pedidos em tempo real e reservas.
- **Gestor:** também produtos, categorias, mesas, equipa e relatórios.

O primeiro gestor é criado no backend com `npm run conta -- <email> GESTOR`.
