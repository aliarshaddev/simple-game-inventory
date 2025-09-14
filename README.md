# Game Inventory — Laravel API + React Frontend

A simple inventory app with a Laravel 12 REST API (Sanctum auth) and a React frontend.  
Includes: items CRUD, caching baseline, and a clean local dev setup.

https://www.loom.com/share/544626eeab0f41e6b3b3b7c316ce958e


## Tech Stack
**Backend:** PHP 8.2+, Laravel 12, PostgreSQL ,Redis , Sanctum  
**Frontend:** React, TypeScript/JSX  

---

## Prerequisites
- **PHP** 8.2+ and **Composer** 2.x  
- **Node.js** 18+ (recommended 20+) and a package manager (npm/pnpm/yarn)  
- **Database:** PostgreSQL 14+ (or MySQL 8—see env notes)  
- **Redis** (optional; only if you enable cache/queues locally)

## Docker Setup

The `docker-compose.yml` is located in the **`backend/`** folder.

### Run containers

From project root:

```bash
cd backend
docker-compose up --build
```

## Quick Start

```bash
# 1) Backend
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan serve 

# 2) Frontend (in another terminal)
cd ../frontend
cp .env.example .env
npm install
npm run dev  
```

Open the app: **http://127.0.0.1:5173**  
API base: **http://127.0.0.1:8000**

---

## Backend (Laravel API)

### 1 Environment
Create `backend/.env` (example below). **Choose ONE** DB driver.

**PostgreSQL example**
```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=inventory_db
DB_USERNAME=inventory_user
DB_PASSWORD=inventory_pass
```

### 2 Install & Run
```bash
cd backend
composer install
cp .env.example .env
# edit .env per above
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

## Frontend (React + Vite)

### 1 Environment
Create `frontend/.env`:
```env
VITE_BACKEND_API_BASE_URL=http://127.0.0.1:8000
```

### 2 Install & Run
```bash
cd frontend
npm install 
npm run dev 
```

---


**Login**
## Creating a User via Tinker

You can quickly create a new user using Laravel Tinker.

Open Tinker:

```bash
php artisan tinker
# Run this command to create user
App\Models\User::create([
    'name' => 'admin',
    'email' => 'admin@example.com',
    'password' => bcrypt('password123'),
]);
```

```bash
# Login (captures cookies)
curl -X POST http://127.0.0.1:8000/api/login
  -H "Content-Type: application/json"
  -d '{"email":"reviewer@example.com","password":"password"}'

# Authenticated request
curl -b cookies.txt http://127.0.0.1:8000/api/items
```

**Create**
```bash
curl -X POST http://127.0.0.1:8000/api/items
  -H "Content-Type: application/json"
  -H "Authorization: Bearer 1|abcxyz..."
  -d '{"name":"Longsword","type":"weapon","rarity":"rare","quantity":5}'
```

---


**Frontend:**
- Visit `http://127.0.0.1:5173` and ensure items list loads after login.


## API Endpoints

All `/api/*` routes except `login` are **auth-protected** (Sanctum).

### Auth
```
POST   /api/login            { email, password } 
POST   /api/logout                                  
GET    /api/user                                 
```

### Items
```
GET    /api/items            -> list items
POST   /api/items            -> create { name, type, rarity, quantity }
PATCH  /api/items/{id}/quantity   -> update quantity { quantity }
DELETE /api/items/{id}       -> remove
```


## Scripts Reference

**Backend**
```bash
php artisan route:list
php artisan cache:clear && php artisan config:clear
```

**Frontend**
```bash
npm run dev
npm run build
```

