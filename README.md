# Realtime Whiteboard – Frontend (Next) + WS Server (Node)

## Visão Geral
Quadro branco colaborativo: desenhe no canvas e sincronize com outros clientes via WebSocket.

## Funcionalidades
- Desenho em tempo real
- Broadcast para múltiplos clientes
- Setup de cliente Next + servidor WS em TypeScript

## Tecnologias Utilizadas
- Next.js 14
- React 18
- ws (WebSocket)
- ts-node
- concurrently

## Pré-requisitos
Node.js 18+ e pnpm

## Como Executar
Clone o repositório:
```bash
git clone https://github.com/seu-usuario/realtime-whiteboard-ws.git
cd realtime-whiteboard-ws
```

Instale as dependências:
```bash
pnpm install
```

Execute em modo de desenvolvimento:
```bash
pnpm dev
```

Acesse no navegador:
```text
http://localhost:5174 (Web) e ws://localhost:8088 (WebSocket)
```

## Scripts Disponíveis
- `pnpm dev` – Roda Web (Next) e WS (ts-node) com concurrently
- `pnpm build` – Build do app Next
- `pnpm start` – Start do app Next

## Estrutura do Projeto
```
app/
  page.tsx
src/
  server.ts
package.json
next.config.mjs
tsconfig.json
```

## Habilidades Demonstradas
Comunicação em tempo real, uso de WebSocket, coordenação multi‑serviço em dev.
