## AeroAbode – Local Development

### Prerequisites

- Docker and Docker Compose
- Node.js 20+ and npm (for local-only runs)
- Python 3.11+ (for local-only ML service runs)

### One-command dev stack (recommended)

From the repo root:

```bash
docker compose -f docker/docker-compose.yml up -d --build
```

This starts:

- `postgres` – PostgreSQL with PostGIS (DB: `aeroabode`)
- `redis` – Redis cache
- `minio` – S3-compatible object storage (console at `http://localhost:9001`)
- `backend-core` – NestJS API on `http://localhost:4000/api`
- `ml-service` – FastAPI embeddings service on `http://localhost:8001`
- `frontend` – Next.js frontend on `http://localhost:3000`

To view container status:

```bash
docker compose -f docker/docker-compose.yml ps
```

To stop everything:

```bash
docker compose -f docker/docker-compose.yml down
```

### Quick health checks

```bash
curl http://localhost:3000
curl "http://localhost:4000/api/properties/search/hybrid?q=Mumbai"
curl http://localhost:8001/docs
```

### Environment configuration

- **backend-core**
  - Uses the env values wired in `docker/docker-compose.yml` (Postgres, JWT secret, MinIO, ML_SERVICE_URL).
  - Database schema can be created from `backend-core/migrations/001_init.sql` against the `postgres` container.

- **ml-service**
  - Reads `DATABASE_URL` and `MODEL_NAME` from environment (see `ml-service/.env.example` for local values).

- **frontend**
  - Uses `NEXT_PUBLIC_BACKEND_URL` (set to `http://backend-core:4000/api` inside Docker, or `http://localhost:4000/api` when running locally).

### Core API routes

- `GET /api/properties/search/hybrid`
  - Query params: `q`, `min_price`, `max_price`, `min_bhk`, `max_bhk`, `lat`, `lng`, `radius_km`
- `GET /api/properties/:id`
- `GET /api/properties/:id/similar`

### Demo listing data

This project can run with seeded demo listings (including apartment image URLs). If your `properties` table is empty, seed it using SQL in the running Postgres container.

Check current data volume:

```bash
docker exec -i aeroabode-postgres psql -U postgres -d aeroabode -c "SELECT COUNT(*) AS properties_count, COUNT(DISTINCT city) AS cities_count FROM properties;"
```

Note: seeded data is synthetic/demo content, not live real-world listings.

### Local (non-Docker) workflow

- **backend-core**
  - `cd backend-core`
  - `npm install`
  - Copy `.env.example` to `.env` and point it at your running Postgres.
  - Apply `migrations/001_init.sql` to your DB.
  - `npm run start:dev`

- **ml-service**
  - `cd ml-service`
  - `python -m venv .venv && .\.venv\Scripts\activate` (Windows)
  - `pip install -r requirements.txt`
  - `cp .env.example .env` and adjust `DATABASE_URL` if needed.
  - `uvicorn main:app --reload --port 8001`

- **frontend**
  - `cd frontend`
  - `npm install`
  - Create `.env.local` with `NEXT_PUBLIC_BACKEND_URL=http://localhost:4000/api`
  - `npm run dev`

