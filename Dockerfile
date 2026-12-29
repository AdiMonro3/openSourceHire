# One container for Google Cloud Run: FastAPI serves the API and the React app.
# Build context is the repo root.

# Step 1: build the React app
FROM node:22-slim AS web
WORKDIR /repo
RUN npm install -g pnpm@9.12.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY frontend/package.json frontend/
COPY cli/package.json cli/
RUN pnpm install --frozen-lockfile --filter frontend
COPY frontend frontend
# Empty API URL = same address as the website.
ENV VITE_API_URL=""
RUN pnpm --filter frontend build

# Step 2: the Python API
FROM ghcr.io/astral-sh/uv:python3.12-bookworm-slim
WORKDIR /app
COPY backend/pyproject.toml backend/uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project
COPY backend ./
COPY --from=web /repo/frontend/dist ./static
ENV PATH="/app/.venv/bin:$PATH"

# Apply DB migrations, then start the API. Cloud Run sets $PORT.
CMD alembic upgrade head && exec uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8080}
