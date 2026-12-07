# La o cafea — Site web de cafenea (OSFIIR IT)

Proiect de învățare (UPB FIIR / OSFIIR IT) structurat ca monorepo:
- `/frontend` — aplicație React + Vite (JavaScript + CSS scris de mână, fără librării externe de UI).
- `/backend` — API REST Java 21 + Spring Boot (dezvoltat separat).

## Structura proiectului

```text
/
├── README.md
├── .gitignore
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── config/site.js        # Conținut centralizat (nume, program, adresă, meniu)
        ├── styles/theme.css      # Variabile CSS (culori, fonturi, spațieri)
        ├── styles/global.css     # Stiluri responsive scrise de mână
        ├── services/ordersApi.js # Client HTTP (fetch) + fallback demo în localStorage
        └── components/
            ├── Header.jsx
            ├── MenuSection.jsx
            ├── OrderForm.jsx
            └── OrderList.jsx
```

## Pornire locală (`/frontend`)

Cerințe: Node.js (v18+).

```bash
cd frontend
npm install
npm run dev
```

*(Pe Windows PowerShell, dacă scripturile `npm.ps1` sunt blocate de politica de execuție, folosește `npm.cmd install` și `npm.cmd run dev`.)*

Aplicația pornește implicit la `http://localhost:5173`.

### Configurare URL backend

Copiază `frontend/.env.example` într-un fișier `frontend/.env` dacă backend-ul rulează pe alt port:

```env
VITE_API_URL=http://localhost:8080
```

Dacă `VITE_API_URL` nu este setată, frontend-ul folosește automat `http://localhost:8080`.

### Mod demo local (fallback)

Dacă serverul backend nu este pornit sau nu răspunde, aplicația nu se blochează:
- Afișează un banner discret în secțiunea de comenzi.
- Salvează și citește comenzile local din `localStorage` (cheia `cafe_demo_orders`), păstrând exact structura JSON a API-ului.
- Imediat ce backend-ul pornește și răspunde la `/api/orders`, frontend-ul trece automat pe datele reale din server.

## Schimbarea temei

Tot conținutul și stilul vizual pot fi schimbate din doar 2 fișiere:
1. `frontend/src/config/site.js` — nume cafenea, descriere, program, adresă, telefon, monedă, produse și prețuri.
2. `frontend/src/styles/theme.css` — variabilele CSS din `:root` (culori, fonturi, raze, lățime maximă).

---

## Contract API pentru Backend (Java 21 + Spring Boot)

Base URL implicit: `http://localhost:8080`

### Cerință CORS

Frontend-ul rulează în dezvoltare pe `http://localhost:5173`. Controller-ul Spring Boot trebuie să permită cereri de la această origine (ex. `@CrossOrigin(origins = "http://localhost:5173")` sau configurare globală `WebMvcConfigurer` cu metodele `GET`, `POST`, `OPTIONS` și header-ul `Content-Type`).

### 1. `POST /api/orders` — Creează o comandă nouă

**Request headers:**
```text
Content-Type: application/json
```

**Request body:**
```json
{
  "customerName": "Ana Popescu",
  "notes": "Fără zahăr, lapte de ovăz",
  "items": [
    {
      "productId": "cappuccino",
      "name": "Cappuccino",
      "unitPrice": 15,
      "quantity": 2
    },
    {
      "productId": "cold-brew",
      "name": "Cold Brew",
      "unitPrice": 14,
      "quantity": 1
    }
  ],
  "total": 44
}
```

**Response (`201 Created`):**
```json
{
  "id": 1,
  "customerName": "Ana Popescu",
  "notes": "Fără zahăr, lapte de ovăz",
  "items": [
    {
      "productId": "cappuccino",
      "name": "Cappuccino",
      "unitPrice": 15,
      "quantity": 2
    },
    {
      "productId": "cold-brew",
      "name": "Cold Brew",
      "unitPrice": 14,
      "quantity": 1
    }
  ],
  "total": 44,
  "status": "RECEIVED",
  "createdAt": "2026-12-10T18:30:00Z"
}
```

### 2. `GET /api/orders` — Listează comenzile salvate

**Response (`200 OK`):**
```json
[
  {
    "id": 1,
    "customerName": "Ana Popescu",
    "notes": "Fără zahăr, lapte de ovăz",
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
]
```

### Specificația câmpurilor

| Câmp | Tip | Obligatoriu | Note |
| :--- | :--- | :--- | :--- |
| `id` | `number` / `string` | în response | Generat de backend (ex. `Long` auto-increment). |
| `customerName` | `string` | Da | Minim 2 caractere. |
| `notes` | `string` | Nu | Poate fi șir gol `""`, maxim 150 caractere. |
| `items` | `array` | Da | Minim 1 element: `{ productId, name, unitPrice, quantity }`. |
| `total` | `number` | Da | Total în RON (backend-ul îl poate recalcula sau valida). |
| `status` | `string` | în response | Ex. `"RECEIVED"` (afișat în UI ca „Primită”). |
| `createdAt` | `string` (ISO-8601) | în response | Ex. `Instant.now().toString()`. |
