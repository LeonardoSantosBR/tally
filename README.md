# Tally

Daily sales counter. Add the products sold, track the total in real time, and when you close the day, the result is saved and appears in the history.

<img width="1907" height="923" alt="image" src="https://github.com/user-attachments/assets/95d83b4f-9cc8-4542-8358-007e8421d9c9" />
<img width="1589" height="920" alt="image" src="https://github.com/user-attachments/assets/df0822a8-1a97-40f4-a6f1-b62f096be53f" />
<img width="969" height="390" alt="image" src="https://github.com/user-attachments/assets/144b98d5-1c02-4dc7-8ac9-6b64c65f4a83" />

</br>
</br>

*Designed for use at a market stall or counter: large interface, few taps, everything in Portuguese.*

## How it works

1. **Open day** - add items (name, price, quantity) and adjust them with `+` / `-`. The total at the top updates with every change.
2. **Close day** - confirm the total, enter **who was responsible for the day**, and save the closing on the server.
3. **Summary** - a receipt for the day, with a share button (Web Share API, with clipboard copy as a fallback).
4. **History** - the icon in the header corner lists all closed days, from most recent to oldest. Tapping a day opens the products sold.

## Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite, Tailwind CSS 4, Zustand, react-icons |
| Backend | Django 5 + Django REST Framework |
| Database | MongoDB (via pymongo, without an ORM) |

## Structure

```
tally-web/
|-- src/                     # frontend
|   |-- components/
|   |   |-- header/          # header + history button
|   |   |-- history/         # history screen and daily card
|   |   |-- modals/          # add, edit, delete, close day, responsible users
|   |   `-- productCard/
|   |-- services/            # HTTP client and API calls
|   |-- stores/              # global state (Zustand)
|   |-- types/
|   |-- utils/
|   |-- App.tsx              # open day + closing orchestration
|   `-- summary.tsx          # daily receipt
`-- backend/                 # Django API (see its own README for details)
    |-- closures/            # routes, views, validation, and Mongo access
    `-- tally/               # root settings and URLs
```

## Running the project

Requires **Node 20+**, **Python 3.12+**, and **MongoDB** (local or Atlas).

### 1. Database

```bash
docker run -d -p 27017:27017 --name tally-mongo mongo
```

Or use a MongoDB Atlas connection string in the next step.

### 2. Backend

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
# source .venv/bin/activate     # Linux/macOS
pip install -r requirements.txt
cp .env.example .env            # set MONGO_URI and define an API_KEY
python manage.py runserver
```

Check `http://localhost:8000/api/health/` - it should return `{"status": "ok", "mongo": true}`.

### 3. Frontend

```bash
npm install
cp .env.example .env.local      # VITE_API_KEY must match the backend API_KEY
npm run dev
```

The app opens at `http://localhost:5173`.

## Environment variables

**Frontend** (`.env.local`)

| Variable | Default | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000/api` | API base URL |
| `VITE_API_KEY` | - | Must match the backend `API_KEY` |

**Backend** (`backend/.env`)

| Variable | Default | Description |
|---|---|---|
| `MONGO_URI` | `mongodb://localhost:27017` | MongoDB connection |
| `MONGO_DB` | `tally` | Database name |
| `API_KEY` | empty | Key required in the `X-API-Key` header. Empty = no check (development only) |
| `CORS_ORIGINS` | `http://localhost:5173` | Allowed origins |
| `DJANGO_SECRET_KEY` | - | Required in production |
| `DJANGO_DEBUG` | `true` | Set to `false` in production |

> `VITE_API_KEY` is embedded in the bundle and is visible to anyone who opens the site. It keeps the API closed for personal use, but is not real authentication. If the app is exposed publicly, replace it with a login system.

## API

Base URL: `/api`. Every endpoint requires the `X-API-Key` header, except `/api/health/`.

| Method | Route | Description |
|---|---|---|
| `GET` | `/health/` | Service status and MongoDB ping |
| `GET` | `/closures/?limit=&skip=` | Closed days, newest first (without products) |
| `POST` | `/closures/` | Records a closing |
| `GET` | `/closures/{id}/` | Day details, including products |
| `DELETE` | `/closures/{id}/` | Removes a closing |

Closing example:

```json
{
  "responsibles": "marcelo and ana",
  "products": [{ "name": "Coxinha", "quantity": 12, "price": 8.0 }]
}
```

`total` and `totalItems` are calculated on the server from `products`; values sent by the client are ignored. `date` is optional (default: today).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Runs the frontend in development mode |
| `npm run build` | Type checking + production build |
| `npm run preview` | Serves the generated build |
| `npm run lint` | ESLint |

## Things worth knowing

- The open day exists **only in the browser's memory**: reloading the page clears items that have not been closed yet. Persisting this in `localStorage` is the natural next step.
- Products are identified by **name**, so two items with the same name overwrite each other.
- If closing fails because the server is unavailable, nothing is deleted: the modal remains open with the error so you can try again.
- Totals are stored as decimal numbers. For real-money use at a larger scale, storing values in cents would be preferable.
