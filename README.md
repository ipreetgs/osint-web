# OSINT Explorer (Full‑Stack Example)

This is a full‑stack clone **in spirit** of [osintframework.com], built with **Node.js (Express)** and **React (Vite)**.
It implements a searchable, collapsible OSINT directory with a small sample dataset.

> ⚠️ **Content rights**: The original OSINT Framework content belongs to its authors. This starter uses a **tiny, original sample dataset**. If you want the full catalog, fetch it from the upstream project (respecting its license) and transform it into the JSON shape in `backend/src/data/osint.json`.

## Project layout

```
osint-framework-clone/
├─ backend/        # Node/Express API (GET /api/tree + basic CRUD)
└─ frontend/       # React UI (Vite), proxied to backend during dev
```

## Quick start (two terminals)

### 1) Backend
```bash
cd backend
npm i
npm run dev
# http://localhost:4000/api/health
```

### 2) Frontend
```bash
cd frontend
npm i
npm run dev
# http://localhost:5173  (proxies /api to :4000)
```

## API

- `GET /api/tree` – returns the full tree JSON.
- `POST /api/tree/node` – add a child node: 
  ```json
  { "parentId": "username", "node": { "id": "newId", "title": "New Tool", "url": "https://example.com", "tags": ["R"] } }
  ```
- `PUT /api/tree/node/:id` – patch a node by id.
- `DELETE /api/tree/node/:id` – remove a node by id (not root).

> 🔒 For production, add authentication before exposing write endpoints.

## Data shape

```jsonc
{
  "id": "root",
  "title": "OSINT Explorer",
  "children": [
    { "id": "username", "title": "Usernames", "children": [
      { "id": "namechk", "title": "Namechk", "url": "https://namechk.com", "tags": ["R"] }
    ]}
  ]
}
```

- `tags`: use `T`, `D`, `R`, `M` to mirror the meaning shown in the UI badges.

## Production build

```bash
# build frontend
cd frontend && npm run build

# serve the built assets behind a reverse proxy (nginx/caddy) and run backend:
cd ../backend && npm run start
```

## Extending

- Add keyboard navigation, favorites, or per‑node notes.
- Persist data in a database (SQLite/PostgreSQL) instead of file JSON.
- Add search operators (e.g., `tag:R twitter`, `title:"Pwned"`).

## License

Your code here is MIT by default. Verify upstream licenses before importing any third‑party content.
---

## Docker, Kubernetes & Harness

### Local (dev) with Docker Compose
```bash
docker compose -f docker-compose.dev.yml up --build
# frontend: http://localhost:5173  backend: http://localhost:4000
```

### Compose (prod-like) with published images
```bash
REGISTRY=ghcr.io/youruser TAG=123 docker compose -f docker-compose.prod.yml up -d
```

### Kubernetes (dev/prod)
Edit images and host:
- Replace `REPLACEME` in `deploy/k8s/*/*.yaml` with your registry (e.g., `ghcr.io/youruser`).
- Replace `REPLACEME_HOST` with your domain.

Apply (dev):
```bash
kubectl apply -f deploy/k8s/dev/namespace.yaml
kubectl -n osint-dev apply -f deploy/k8s/dev/
```

Apply (prod):
```bash
kubectl apply -f deploy/k8s/prod/namespace.yaml
kubectl -n osint-prod apply -f deploy/k8s/prod/
```

### Harness CI/CD
- **CI**: `deploy/harness/ci-build.yaml` builds and pushes both images.
- **CD**: `deploy/harness/cd-deploy.yaml` applies K8s manifests; approval gate for prod.

> Make sure to wire your connectors (`YOUR_GIT_CONNECTOR`, `YOUR_REGISTRY_CONNECTOR`, `YOUR_K8S_INFRA`) and replace placeholders.