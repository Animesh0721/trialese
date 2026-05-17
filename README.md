# Candidate Profile Shortlisting System

A full-stack recruiter dashboard built with React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and OpenRouter AI.

## Features

- Candidate management with add and list pages
- Job requirement matching with skill overlap, experience ranking, and category labels
- AI-powered shortlisting using OpenRouter `openai/gpt-5.2`
- Responsive modern UI with dark/light theme and sidebar navigation
- Search and filter candidates
- Save shortlisted candidates locally
- AI-generated interview questions and candidate recommendations

## Folder Structure

- `/backend` — Node.js API server
- `/frontend` — React + Vite application
- `.env.example` — environment variable template

## Setup Instructions

### 1. Clone repository

```bash
cd /path/to/trialese
```

### 2. Create environment files

Copy the environment template to the backend folder:

```bash
cp .env.example backend/.env
```

Update `backend/.env` with your actual values:

```text
MONGODB_URI=mongodb+srv://parth:<db_password>@cluster0.ousbiuz.mongodb.net/candidates?retryWrites=true&w=majority
OPENROUTER_API_KEY=YOUR_OPENROUTER_KEY
PORT=5000
```

### 3. Install dependencies

```bash
npm install
npm run install:all
```

### 4. Start the app

Run backend and frontend concurrently:

```bash
npm run dev
```

Alternative commands:

```bash
npm run dev:backend
npm run dev:frontend
```

### 5. Open the frontend

Visit: `http://localhost:5173`

## API Endpoints

### Candidate management

- `POST /api/candidates`
  - body: `{ name, email, skills, experience, bio }`
- `GET /api/candidates`
  - returns list of stored candidates

### Matching

- `POST /api/match`
  - body: `{ requiredSkills, preferredSkills, minExperience }`
  - returns computed match score, matched skills, and ranking category

### AI shortlisting

- `POST /api/ai/shortlist`
  - body: `{ requiredSkills, preferredSkills, minExperience }`
  - uses OpenRouter to analyze candidates and recommend top performers

## API Testing Examples

```bash
curl -X POST http://localhost:5000/api/candidates \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha Patel","email":"asha@example.com","skills":["React","Node.js","MongoDB"],"experience":4,"bio":"Front-end engineer with product delivery experience."}'
```

```bash
curl http://localhost:5000/api/candidates
```

```bash
curl -X POST http://localhost:5000/api/match \
  -H "Content-Type: application/json" \
  -d '{"requiredSkills":["React","Node.js"],"preferredSkills":["TypeScript","AWS"],"minExperience":3}'
```

```bash
curl -X POST http://localhost:5000/api/ai/shortlist \
  -H "Content-Type: application/json" \
  -d '{"requiredSkills":["React","Node.js"],"preferredSkills":["TypeScript","AWS"],"minExperience":3}'
```

## Notes

- Backend runs on port `5000`.
- Frontend runs on port `5173` and proxies `/api` requests to the backend.
- Keep your real API keys in `backend/.env` only.
