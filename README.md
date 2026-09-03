# Tally

Contador de vendas do dia. Você adiciona os produtos vendidos, acompanha o total em
tempo real e, ao fechar o dia, o resultado é gravado e passa a aparecer no histórico.

<img width="1907" height="923" alt="image" src="https://github.com/user-attachments/assets/95d83b4f-9cc8-4542-8358-007e8421d9c9" />
<img width="1589" height="920" alt="image" src="https://github.com/user-attachments/assets/df0822a8-1a97-40f4-a6f1-b62f096be53f" />
<img width="969" height="390" alt="image" src="https://github.com/user-attachments/assets/144b98d5-1c02-4dc7-8ac9-6b64c65f4a83" />

</br>
</br>

*Pensado para uso em feira/balcão: interface grande, poucos toques, tudo em português.*

## Como funciona

1. **Dia em aberto** — adicione itens (nome, preço, quantidade) e ajuste com `+` / `-`.
   O total no topo acompanha cada mudança.
2. **Fechar dia** — confirma o total, pergunta **quem foi responsável pelo dia** e grava
   o fechamento no servidor.
3. **Resumo** — comprovante do dia, com botão de compartilhar (Web Share API, com
   cópia para a área de transferência como alternativa).
4. **Histórico** — ícone no canto do cabeçalho. Lista todos os dias fechados, do mais
   recente para o mais antigo; tocar num dia abre os produtos vendidos.

## Stack

| Camada | Tecnologias |
|---|---|
| Front | React 19, TypeScript, Vite, Tailwind CSS 4, Zustand, react-icons |
| Back | Django 5 + Django REST Framework |
| Banco | MongoDB (via pymongo, sem ORM) |

## Estrutura

```
tally-web/
├── src/                     # front
│   ├── components/
│   │   ├── header/          # cabeçalho + botão de histórico
│   │   ├── history/         # tela de histórico e card de cada dia
│   │   ├── modals/          # adicionar, editar, excluir, fechar dia, responsáveis
│   │   └── productCard/
│   ├── services/            # cliente HTTP e chamadas da API
│   ├── stores/              # estado global (Zustand)
│   ├── types/
│   ├── utils/
│   ├── App.tsx              # dia em aberto + orquestração do fechamento
│   └── summary.tsx          # comprovante do dia
└── backend/                 # API Django (README próprio com detalhes)
    ├── closures/            # rotas, views, validação e acesso ao Mongo
    └── tally/               # settings e urls raiz
```

## Rodando o projeto

Precisa de **Node 20+**, **Python 3.12+** e um **MongoDB** (local ou Atlas).

### 1. Banco

```bash
docker run -d -p 27017:27017 --name tally-mongo mongo
```

Ou use uma connection string do MongoDB Atlas no passo seguinte.

### 2. Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # Linux/macOS
pip install -r requirements.txt
cp .env.example .env            # ajuste MONGO_URI e defina uma API_KEY
python manage.py runserver
```

Confira em `http://localhost:8000/api/health/` — deve responder
`{"status": "ok", "mongo": true}`.

### 3. Front

```bash
npm install
cp .env.example .env.local      # VITE_API_KEY deve ser igual à API_KEY do backend
npm run dev
```

Abre em `http://localhost:5173`.

## Variáveis de ambiente

**Front** (`.env.local`)

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000/api` | Base da API |
| `VITE_API_KEY` | — | Precisa bater com a `API_KEY` do backend |

**Backend** (`backend/.env`)

| Variável | Padrão | Descrição |
|---|---|---|
| `MONGO_URI` | `mongodb://localhost:27017` | Conexão com o Mongo |
| `MONGO_DB` | `tally` | Nome do banco |
| `API_KEY` | vazio | Chave exigida no header `X-API-Key`. Vazia = sem checagem (só dev) |
| `CORS_ORIGINS` | `http://localhost:5173` | Origens liberadas |
| `DJANGO_SECRET_KEY` | — | Obrigatória em produção |
| `DJANGO_DEBUG` | `true` | `false` em produção |

> A `VITE_API_KEY` é embutida no bundle e fica visível para quem abrir o site. Ela
> serve para manter a API fechada num uso pessoal, não como autenticação de verdade —
> se o app for exposto publicamente, o caminho é trocar por login.

## API

Base: `/api`. Tudo exige o header `X-API-Key`, exceto `/api/health/`.

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/health/` | Status do serviço e ping no Mongo |
| `GET` | `/closures/?limit=&skip=` | Dias fechados, mais recentes primeiro (sem os produtos) |
| `POST` | `/closures/` | Registra um fechamento |
| `GET` | `/closures/{id}/` | Detalhe do dia, com os produtos |
| `DELETE` | `/closures/{id}/` | Remove um fechamento |

Exemplo de fechamento:

```json
{
  "responsibles": "marcelo e ana",
  "products": [{ "name": "Coxinha", "quantity": 12, "price": 8.0 }]
}
```

`total` e `totalItems` são calculados no servidor a partir de `products` — valores
enviados pelo cliente são ignorados. `date` é opcional (padrão: hoje).

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Front em modo desenvolvimento |
| `npm run build` | Checagem de tipos + build de produção |
| `npm run preview` | Serve o build gerado |
| `npm run lint` | ESLint |

## Detalhes que valem saber

- O dia em aberto vive **só na memória do navegador**: recarregar a página zera os
  itens ainda não fechados. Persistir isso em `localStorage` é o próximo passo
  natural.
- Os produtos são identificados pelo **nome**, então dois itens com o mesmo nome se
  sobrepõem.
- Se o fechamento falhar (servidor fora do ar), nada é apagado: o modal continua
  aberto com o erro para você tentar de novo.
- Os totais são gravados como número decimal. Para uso com dinheiro "de verdade" em
  escala maior, o ideal seria guardar em centavos.
