<div align="center">

# bookmarks

**A simple app for saving bookmarks and notes so you never lose track of where things are.**

[![React](https://img.shields.io/badge/react-19-61dafb.svg?logo=react)](https://react.dev/)
[![Fastify](https://img.shields.io/badge/fastify-backend-black.svg?logo=fastify)](https://fastify.dev/)
[![SQLite](https://img.shields.io/badge/sqlite-database-003b57.svg?logo=sqlite)](https://www.sqlite.org/)
[![Docker](https://img.shields.io/badge/docker-compose-2496ED.svg?logo=docker)](https://docs.docker.com/compose/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-early%20development-yellow.svg)]()

[Tech Stack](#tech-stack) · [Prerequisites](#prerequisites) · [Setup](#setup)

</div>

---

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| Frontend | [React](https://react.dev/) | Served by Nginx in Docker, Vite dev server locally |
| Backend | [Fastify](https://fastify.dev/) | REST API |
| Database | [SQLite](https://www.sqlite.org/) | Stored locally in `backend/data` |
| Containers | [Docker Compose](https://docs.docker.com/compose/) | Runs the frontend and backend together |
| Package manager | [pnpm](https://pnpm.io/) | Used in both `backend/` and `frontend/` |

## Prerequisites

### Docker setup

| Requirement | Version | Notes |
|---|---|---|
| [Docker](https://docs.docker.com/get-docker/) | recent version | Includes Docker Compose |

### Local development

| Requirement | Version | Notes |
|---|---|---|
| [Node.js](https://nodejs.org/) | 22 or newer | |
| [pnpm](https://pnpm.io/installation) | latest | `npm i -g pnpm` |

## Setup

**1. Clone the repository**

```sh
git clone https://github.com/tobyd25/bookmarks.git
cd bookmarks
```

**2. Create a `.env` file**

The backend reads `backend/.env`, and Docker Compose requires it to exist, so copy the example file:

```sh
cp backend/.env.example backend/.env
```

Edit `backend/.env` to change settings such as `PORT`.

### Option A: Docker (recommended)

Requires the [Docker setup](#docker-setup) prerequisites.

```sh
docker compose up
```

| Service | URL |
|---|---|
| Frontend | `http://localhost:8080` |
| Backend | `http://localhost:3000` |

Set `PORT` in your environment or a root `.env` file to change the ports. Both services currently use the same value, so changing `PORT` changes the backend and frontend ports together.

Useful commands:

```sh
docker compose logs -f        # follow logs
docker compose down           # stop and remove containers
docker compose up -d --build  # rebuild after code changes
```

Containers restart automatically unless you stop them. The database lives in `backend/data`, so it survives rebuilds.

### Option B: Local development

Requires the [Local development](#local-development) prerequisites.

**3. Install dependencies**

```sh
pnpm i
pnpm -C backend i
pnpm -C frontend i
```

**4. Start both servers**

```sh
pnpm dev
```

This runs the backend and frontend together. Open the URL Vite prints, usually `http://localhost:5173`.

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.