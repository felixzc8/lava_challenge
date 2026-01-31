# Shoe Store

A full-stack e-commerce shoe store application.

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, CSS Modules
- **Backend**: FastAPI, SQLAlchemy, Pydantic
- **Database**: PostgreSQL

## Prerequisites

- Node.js 18+
- Python 3.10+
- PostgreSQL

## Setup

### Database

```bash
# Start PostgreSQL (macOS/Homebrew)
brew services start postgresql@14

# Create database
createdb shoestore
```

### Backend

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Seed database
python seed.py

# Run server
uvicorn app.main:app --reload
```

Backend runs at http://localhost:8000

API docs at http://localhost:8000/docs

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Run dev server
npm run dev
```

Frontend runs at http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products/` | List products |
| GET | `/api/products/?trending=true` | List trending products |
| GET | `/api/products/?new_arrival=true` | List new arrivals |
| GET | `/api/products/{id}` | Get product by ID |
| POST | `/api/products/` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

## Environment Variables

### Backend

Create `backend/.env`:

```
DATABASE_URL=postgresql://username@localhost:5432/shoestore
```

### Frontend

Create `frontend/.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```
