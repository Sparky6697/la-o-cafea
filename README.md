# La o cafea

Site de cafenea pentru OSFIIR IT.
Frontend in `/frontend` (React + Vite), backend in `/backend` (Spring Boot).

## Setup frontend

```bash
cd frontend
npm install
npm run dev
```

Ruleaza pe `http://localhost:5173`. Daca nu e pornit backend-ul, comenzile se salveaza in `localStorage`.

## API

URL-ul default e `http://localhost:8080` (sau `VITE_API_URL` din `frontend/.env`). Pe backend trebuie permis CORS pentru `http://localhost:5173`.

### `POST /api/orders`

Request:
```json
{
  "customerName": "Andrei",
  "notes": "fara zahar",
  "items": [
    {
      "productId": "cappuccino",
      "name": "Cappuccino",
      "unitPrice": 15,
      "quantity": 2
    }
  ],
  "total": 30
}
```

Response (`201`):
```json
{
  "id": 1,
  "customerName": "Andrei",
  "notes": "fara zahar",
  "items": [
    {
      "productId": "cappuccino",
      "name": "Cappuccino",
      "unitPrice": 15,
      "quantity": 2
    }
  ],
  "total": 30,
  "status": "RECEIVED",
  "createdAt": "2026-12-09T14:22:10Z"
}
```

### `GET /api/orders`

Intoarce lista cu comenzile in formatul de mai sus (`200`).
