# Feature: Histórico de dias fechados

Botão com ícone de histórico no Header → tela/modal listando todos os dias fechados,
persistidos num backend Django + MongoDB.

Decisões: registro por **dia fechado**, **single-user** (sem login), **Django + DRF + PyMongo** (sem ORM).

---

## 1. Modelo de dados

Coleção `closures` no MongoDB:

```json
{
  "_id": ObjectId,
  "date": "2026-09-02",              // ISO, chave lógica do dia
  "closedAt": "2026-09-02T21:14:00Z",// timestamp do fechamento
  "responsiblesRaw": "Leo, Maria",   // responsáveis, texto livre como digitado
  "total": 1234.5,                   // em reais (float, 2 casas)
  "totalItems": 37,
  "products": [
    { "name": "Coxinha", "quantity": 12, "price": 8.0, "lineTotal": 96.0 }
  ]
}
```

**Responsáveis** — um único campo string, gravado exatamente como digitado (com `trim`).
Sem array derivado, sem normalização: o campo é para leitura humana no histórico.

Índices:
- `date` (descendente) — ordenação da listagem.
- `date` único **se** quiser 1 fechamento por dia. Recomendo **não** ser único:
  permite fechar o caixa mais de uma vez no mesmo dia (turnos). A listagem agrupa por data.

`price`/`total` como float atende o escopo; se depois virar dinheiro "sério",
migrar para centavos inteiros (`totalCents`).

---

## 2. Backend (`/api` — novo repo ou pasta `backend/`)

Estrutura:

```
backend/
  manage.py
  tally/                 # settings, urls, wsgi
    settings.py
    urls.py
  closures/
    mongo.py             # cliente pymongo + get_collection()
    serializers.py       # DRF Serializers (validação, sem ModelSerializer)
    repository.py        # list_closures / create_closure / get_closure / delete_closure
    views.py             # APIView / ViewSet
    urls.py
  requirements.txt
  .env.example           # MONGO_URI, MONGO_DB, API_KEY, CORS_ORIGINS
```

Pontos de configuração:
- `INSTALLED_APPS`: sem `django.contrib.admin/auth/contenttypes/sessions` (não há ORM/SQL).
  `DATABASES = {}` para evitar necessidade de migrations.
- `rest_framework`, `corsheaders` (liberar o domínio do front).
- Cliente pymongo criado **uma vez** em nível de módulo (`MongoClient` já é pool-safe).
- Proteção: header `X-API-Key` conferido por middleware/permission simples, valor em env.

### Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/closures/` | Lista paginada, `?limit=&cursor=` ou `?page=`, ordenada por `date` desc. Retorna resumo (sem `products`) |
| `GET` | `/api/closures/{id}/` | Detalhe completo com `products` |
| `POST` | `/api/closures/` | Cria fechamento. Body = payload do "Fechar dia" |
| `DELETE` | `/api/closures/{id}/` | Remove (útil para corrigir fechamento errado) |
| `GET` | `/api/closures/stats/` | *(opcional)* total do mês / últimos 7 dias |

Serialização: converter `ObjectId` → `str` na saída (`id`), nunca expor `_id` cru.

Validação no POST: `products` não-vazio, `quantity >= 1`, `price >= 0`,
`total` recalculado no servidor a partir de `products` (não confiar no cliente),
`responsiblesRaw` obrigatório, 2–120 chars após `trim` (400 se vazio); gravado com `trim`.

Erros: 400 com `{"detail": ..., "errors": {...}}`; 404 para id inexistente/ObjectId inválido.

---

## 3. Frontend

### 3.1 Camada de API
- `src/services/api.ts` — `fetch` com `VITE_API_URL`, header `X-API-Key`, tratamento de erro
  centralizado (lança `ApiError` com status + mensagem).
- `src/services/closures.ts` — `listClosures()`, `getClosure(id)`, `createClosure(payload)`.
- `src/types/closure.ts` — `Closure`, `ClosureSummary`, `ClosureProduct`.

### 3.2 Store
- `src/stores/useClosuresStore.ts` (zustand): `closures`, `status: 'idle'|'loading'|'error'`,
  `error`, `fetchClosures()`, `saveClosure(payload)`.
- Não duplicar estado do dia atual; o histórico é só leitura + um write no fechamento.

### 3.3 UI
- `Header.tsx`: botão ícone `FaHistory`/`FaClockRotateLeft` (react-icons, já é dependência),
  `aria-label="Histórico de vendas"`, à direita do título.
- `src/components/history/HistoryModal.tsx` — full-screen no mobile, seguindo o padrão visual
  dos modais atuais (`rounded-3xl`, `bg-white`, overlay `bg-black/40`).
  - Estados: loading (skeleton), erro (mensagem + "Tentar de novo"), vazio ("Nenhum dia fechado ainda").
  - Lista: `HistoryDayCard` com data por extenso (reusar `getDateInfo`), total (`formatBRL`),
    nº de itens e **responsáveis** (linha menor, `text-slate-400`, truncada com `line-clamp-1`).
    Clique expande/abre detalhe.
- `src/components/history/HistoryDetail.tsx` — responsáveis no topo, linhas de produto
  (`nome  Nx  R$`) + total, reusando `buildSummaryMessage` para o botão "Compartilhar".

### 3.4 Modal de responsáveis
`src/components/modals/ResponsiblesModal.tsx` — segundo passo do fechamento.

- Um único `<input>` de texto: label "Quem foi responsável pelo dia?",
  placeholder `Ex: Leo, Maria`, `autoFocus`, `enterKeyHint="done"`.
- Submit via `<form onSubmit>` para o Enter do teclado mobile funcionar.
- Botões "Voltar" (retorna ao `CloseMarketModal`) e "Confirmar".
- "Confirmar" desabilitado enquanto `value.trim()` for menor que 2 chars;
  erro inline se o servidor rejeitar.
- Estado `saving`: botão vira "Salvando..." e desabilita — é aqui que o POST acontece,
  então o modal precisa segurar o loading, não o `CloseMarketModal`.
- Sugestão de conveniência (opcional): guardar o último valor em `localStorage`
  e pré-preencher — na prática os responsáveis repetem muito entre os dias.

### 3.5 Integração com o fluxo de fechar dia
O fluxo passa a ter dois modais em sequência. `App.tsx` troca os dois booleans por um
`closeStep: 'idle' | 'confirm' | 'responsibles'` — dois `useState` independentes deixam
estado inconsistente possível (os dois abertos).

1. "Fechar dia" → `closeStep = 'confirm'` (`CloseMarketModal`, inalterado; o `onConfirm`
   agora só avança de passo).
2. `onConfirm` → `closeStep = 'responsibles'`.
3. Submit do `ResponsiblesModal` → monta payload (produtos + total + `responsiblesRaw`)
   e `await saveClosure(payload)`.
4. Sucesso → fecha o modal, mostra `Summary`, e **então** limpa (`clearProducts()`,
   `resetMoneyEarned()`) — hoje o estado nem é limpo; entra junto nessa mudança.
5. Falha → modal continua aberto com o texto digitado e a mensagem de erro;
   nunca limpar sem confirmação do servidor.

`Summary` recebe os responsáveis para exibir, e `buildSummaryMessage` ganha um parâmetro
a mais para incluir a linha "Responsáveis: ..." no texto compartilhado.

---

## 4. Resiliência offline (recomendado, escopo pequeno)
O uso é numa feira/venda — rede pode falhar.
- `persist` do zustand (middleware já disponível) para o dia em andamento em `localStorage`:
  não perde vendas se a aba fechar.
- Fila simples: fechamento que falhou fica em `localStorage` como `pendingClosures`
  e é reenviado no próximo carregamento/`fetchClosures`.
- `date` + `closedAt` como chave de idempotência no POST (409 → tratar como sucesso)
  evita duplicar ao reenviar.

Se quiser cortar escopo, isso é a primeira coisa a adiar — mas custa pouco.

---

## 5. Ordem de implementação

1. **Backend base** — projeto Django, settings sem ORM, conexão Mongo, healthcheck `/api/health/`.
2. **POST + GET lista/detalhe** com validação e testes (`pytest` + `mongomock` ou Mongo em Docker).
3. **Front: camada de serviço + store**, sem UI (verificar com o app rodando).
4. **`ResponsiblesModal` + `closeStep`** — segundo passo do fechamento.
5. **Salvar no fechar dia** + limpeza de estado + tratamento de erro.
6. **Botão de histórico + modal de lista**.
7. **Detalhe do dia** + compartilhar.
8. (Opcional) offline/fila, stats, DELETE.

---

## 6. Pontos em aberto
- Onde hospedar? (Mongo Atlas free tier + Render/Fly para o Django é o caminho barato.)
- Fuso: gravar `closedAt` em UTC e formatar em `America/Sao_Paulo` no front.
- Responsáveis é texto livre e fica assim de propósito. Se um dia quiser relatório por
  pessoa, aí entra o split/normalização — um backfill simples sobre os docs existentes.
- `products` usa `name` como chave única no store atual — dois produtos com mesmo nome
  colidem. Não bloqueia essa feature, mas vale corrigir com um `id` em algum momento.
