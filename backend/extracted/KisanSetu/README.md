# 🌾 KisanSetu FastAPI Backend

Production-ready, high-performance REST API backend for **KisanSetu** built with **Python FastAPI**, **PostgreSQL**, **SQLAlchemy ORM**, and **JWT Authentication**.

---

## 🚀 Quick Setup Guide

### 1. Prerequisites
- Python ≥ 3.10
- PostgreSQL (or automated SQLite fallback for local offline testing)
- Node.js ≥ 18 (for the frontend)

---

### 2. Install Python Dependencies

Open your terminal, navigate to the `backend/` directory, and install the required packages:

```bash
cd backend
pip install -r requirements.txt
```

---

### 3. Create PostgreSQL Database

If you are using PostgreSQL, create a database named `kisansetu` using `psql` or pgAdmin:

```sql
CREATE DATABASE kisansetu;
```

---

### 4. Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update your `.env` with your PostgreSQL database credentials:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/kisansetu
SECRET_KEY=kisansetu_jwt_super_secret_key_change_in_production_2026
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=1440
WEATHER_API_KEY=
FRONTEND_URL=http://localhost:5173
```

*(Note: If PostgreSQL is not installed or running, the backend automatically provides a zero-config SQLite fallback `kisansetu.db` so the app and demo remain 100% operational).*

---

### 5. Create Database Tables & Seed Demo Data

Run the seed script to create all database tables and populate rich demo datasets (users, crops, marketplace lots, mandi prices, government schemes, and expert Q&A):

```bash
python seed.py
```

Demo Credentials seeded:
- **Farmer**: `demo@kisansetu.in` / `kisan1234`
- **Buyer**: `procurement@agrofresh.in` / `buyer1234`

---

### 6. Start the FastAPI Backend

Run uvicorn to start the API server on port `8000`:

```bash
uvicorn app.main:app --reload --port 8000
```

The API will be live at:
**http://localhost:8000**

---

### 7. Interactive API Documentation (Swagger & OpenAPI)

- **Swagger UI**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc UI**: [http://localhost:8000/redoc](http://localhost:8000/redoc)
- **OpenAPI Schema**: [http://localhost:8000/openapi.json](http://localhost:8000/openapi.json)

---

### 8. Start the Frontend

In a separate terminal, from the project root directory:

```bash
npm install
npm run dev
```

The frontend will be live at:
**http://localhost:5173**

---

### 9. Frontend-to-Backend Communication

The frontend connects to the backend via standard REST APIs:
- In development, Vite is configured with a proxy forwarding `/api/*` calls to `http://localhost:8000`.
- Alternatively, `VITE_API_URL=http://localhost:8000` in the frontend `.env` configures direct HTTP requests.
- All requests use standard JSON payloads and return a consistent response envelope:
  ```json
  {
    "success": true,
    "data": { ... },
    "message": "Operation successful"
  }
  ```
- Protected routes include the JWT Bearer token via `Authorization: Bearer <token>` header.

---

## 📡 API Endpoints Reference

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new farmer or buyer | No |
| `POST` | `/api/auth/login` | Login and receive JWT access token | No |
| `GET` | `/api/auth/me` | Fetch currently authenticated user profile | Yes |
| `PATCH`| `/api/auth/profile` | Update user profile fields | Yes |

### 🌾 Crops (`/api/crops`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/crops` | List agricultural crops (filter by category) | No |
| `GET` | `/api/crops/{crop_id}` | Get crop details | No |
| `POST` | `/api/crops` | Register a new crop | Yes |

### 🚜 Marketplace Listings (`/api/listings`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/listings` | Search/filter active produce listings | No |
| `GET` | `/api/listings/{id}` | Get listing by ID | No |
| `POST` | `/api/listings` | Create a new produce listing | Yes (Farmer) |
| `PUT` | `/api/listings/{id}` | Update listing details | Yes (Owner) |
| `PATCH`| `/api/listings/{id}/sold`| Toggle listing active/sold status | Yes (Owner) |
| `DELETE`| `/api/listings/{id}` | Delete a listing | Yes (Owner) |

### 📊 Mandi Prices (`/api/mandi`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/mandi/prices` | Filterable APMC mandi prices | No |
| `GET` | `/api/mandi/prices/{crop_name}` | 30-day historical trend & stats | No |
| `GET` | `/api/mandi/crops` | Distinct commodity list | No |
| `GET` | `/api/mandi/top-movers` | Daily top price gainers & losers | No |

### 🏛️ Government Schemes (`/api/schemes`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/schemes` | List government schemes (category/search) | No |
| `GET` | `/api/schemes/{id}` | Get single scheme details | No |

### 🌦️ Weather & Advisories (`/api/weather`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/weather/districts` | List supported climate districts | No |
| `GET` | `/api/weather/{location}`| Hyperlocal weather + farm spray advisories | No |

### 💬 Expert Advisory (`/api/advisory`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/advisory` | Submit question & get agronomic recommendation | No (Optional) |
| `GET` | `/api/advisory/history` | List community advisory Q&A | No |
| `POST` | `/api/advisory/{id}/answer` | Expert submits answer | Yes |
| `GET` | `/api/advisory/experts` | Directory of verified agronomists | No |
