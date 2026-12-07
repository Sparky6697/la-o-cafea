# La o cafea

Site-ul de cafenea pentru proiectul de la OSFIIR IT.
Eu am facut frontend-ul (`/frontend`, React + Vite, CSS simplu), iar Jamal face backend-ul (`/backend`, Spring Boot).

## Cum se porneste frontend-ul

```bash
cd frontend
npm install
npm run dev
```

Pe Windows PowerShell daca face figuri `npm`, merge cu `npm.cmd install` si `npm.cmd run dev`.
Ruleaza pe `http://localhost:5173`.

Daca nu e pornit backend-ul, nu crapa — salveaza comenzile local in `localStorage` ca sa mearga demo-ul.

Daca vrea cineva sa schimbe tema sau produsele:
- textele si meniul sunt in `frontend/src/config/site.js`
- culorile si fonturile sunt in `frontend/src/styles/theme.css`

## Pentru Jamal (API)

Frontend-ul trimite request-uri la `VITE_API_URL` (daca nu e setat in `frontend/.env`, foloseste `http://localhost:8080`).

Sa ai CORS activat pentru `http://localhost:5173`, gen `@CrossOrigin(origins = "http://localhost:5173")`, altfel blocheaza browser-ul request-urile.

### `POST /api/orders`

Ce trimite frontend-ul:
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

Ce astept inapoi (`201`):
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

### `GET /api/orders`

Returneaza un array cu comenzi in acelasi format de mai sus (`200`).

Note rapide pe campuri:
- `customerName`: string, minim 2 caractere
- `notes`: optional (poate fi `""`, maxim 150 caractere)
- `items`: lista cu minim 1 produs (`productId`, `name`, `unitPrice`, `quantity`)
- `total`: numar (in RON)
- `status`: `"RECEIVED"` (in UI apare „Primită”)
- `createdAt`: ISO string (ex. `Instant.now().toString()`)
