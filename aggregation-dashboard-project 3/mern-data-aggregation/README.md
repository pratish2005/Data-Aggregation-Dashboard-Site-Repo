# MERN Data Aggregation Dashboard

An interactive dashboard that uses MongoDB's `$bucket` aggregation pipeline to
group students by marks range, sort them by score, and compute statistics (CO6).

## Prerequisites
- Node.js >= 18
- MongoDB (local or Atlas)

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev     # auto-seeds 10 sample students on first run
```

### Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
```

## API Endpoints
| Method | Route | Description |
|--------|-------|-------------|
| GET | /api/aggregate/groups | $bucket grouping (0-40, 41-70, 71-100) |
| GET | /api/aggregate/sorted | Students sorted by marks desc |
| GET | /api/aggregate/stats | Total, average, highest, lowest |

## Aggregation Pipelines Used
- **$bucket** → groups students into mark ranges with output
- **$project** → selects only name and marks fields
- **$sort** → sorts by marks descending
- **$group** → computes aggregate statistics

## Tech Stack
- **Backend**: Node.js, Express 4, Mongoose
- **Frontend**: React 18, Create React App
- **Database**: MongoDB
