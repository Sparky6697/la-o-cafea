# La o cafea

Site de cafenea pentru proiectul de la OSFIIR IT.
Frontend in `/frontend` cu React si Vite. Backend in `/backend` cu Spring Boot.

## Pornire frontend

```bash
cd frontend
npm install
npm run dev
```

Pe PowerShell daca nu merge `npm`, folosesti `npm.cmd install` si `npm.cmd run dev`.
Porneste pe `http://localhost:5173`.

Daca backend-ul nu e pornit, comenzile se salveaza local in `localStorage`.

Unde se modifica datele si culorile:
- `frontend/src/config/site.js` pentru nume, program, adresa, produse si preturi
- `frontend/src/styles/theme.css` pentru culori si fonturi

## API backend

Base URL implicit este `http://localhost:8080`, sau din `VITE_API_URL` in `frontend/.env`.
Trebuie activat CORS pe `http://localhost:5173`, de exemplu `@CrossOrigin(origins = "http://localhost:5173")`.

### POST /api/orders

Request:
```json
{
  "customerName": "Ana Popescu",
  "notes": "Fara zahar, lapte de ovaz",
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

Response 201:
```json
{
  "id": 1,
  "customerName": "Ana Popescu",
  "notes": "Fara zahar, lapte de ovaz",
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
  "createdAt": "2026-12-10T18:30:00Z"
}
```

### GET /api/orders

Returneaza o lista JSON cu comenzi in formatul de mai sus, status 200.
