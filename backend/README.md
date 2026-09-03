# Tally — backend

Django + DRF + MongoDB (pymongo, sem ORM).

## Rodar local

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows PowerShell
# source .venv/bin/activate     # Linux/macOS
pip install -r requirements.txt
cp .env.example .env

docker run -d -p 27017:27017 --name tally-mongo mongo   # se não usar Atlas
python manage.py runserver
```

`http://localhost:8000/api/health/` deve responder `{"status": "ok", "mongo": true}`.

## Endpoints

| Método | Rota | Descrição |
|---|---|---|
| `GET` | `/api/health/` | Status do serviço + ping no Mongo (sem auth) |
| `GET` | `/api/closures/?limit=&skip=` | Lista fechamentos (sem `products`), mais recentes primeiro |
| `POST` | `/api/closures/` | Cria um fechamento |
| `GET` | `/api/closures/{id}/` | Detalhe com `products` |
| `DELETE` | `/api/closures/{id}/` | Remove um fechamento |

Todas menos `/api/health/` exigem o header `X-API-Key` quando `API_KEY` está definida.

### POST /api/closures/

```json
{
  "responsibles": "Leo, Maria",
  "products": [{ "name": "Coxinha", "quantity": 12, "price": 8.0 }]
}
```

`date` é opcional (padrão: hoje, UTC). `total` e `totalItems` são calculados no
servidor a partir de `products` — valores enviados pelo cliente são ignorados.
