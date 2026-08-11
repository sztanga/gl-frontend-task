# GL Frontend Assessment

Casino finder quiz (Nuxt / Vue) plus a Twig-only bonus catalog preview, backed by a Symfony assessment API.

## Requirements

- Git
- Docker Desktop, Docker Engine with Compose, or an equivalent Docker setup

## Run Locally

Fork the repository. When done, create pull request and send it over.

This is a self-contained development project. It uses standard PHP, Composer and Node Docker images. It does not need personal credentials, privileged access, the Docker socket or access to folders outside this repository.

You can review `docker-compose.yml` and both Dockerfiles before running anything.

From your clean clone:

```bash
docker compose up --build
```

Open:

- Frontend: http://localhost:3000
- Twig preview: http://localhost:8081/twig-preview
- API health check: http://localhost:8081/api/health
- Assessment data: http://localhost:8081/api/assessment

## Approach

### Vue casino finder (`/`)

1. The Nuxt page loads catalog data through the existing BFF route `GET /api/assessment` (proxied to Symfony).
2. `useAssessmentQuiz` drives a one-question-at-a-time flow with selected answers, back/next, progress and validation.
3. `matchCasinos` scores each casino by counting how many selected option ids appear in `matchingAnswers`, keeps only scores above zero, then sorts highest first (stable API order on ties).
4. Results render ranked Figma-style bonus cards (`BonusCard`) with loading, empty and error states handled by `StatePanel`.

Reusable pieces live under `frontend/app/components/`. The app is written in TypeScript. No extra client UI libraries were added.

### Twig preview (`/twig-preview`)

Symfony already passes `casinos` into the template. The page lists every bonus via the reusable partial `api/templates/components/bonus_card.html.twig`. Styling mirrors the Vue cards and stays responsive without Vue.

### Matching example

Answers `{ new-player, welcome-bonus, slots, mobile }` rank **North Star Casino** first (4/4), then **Lucky Lantern** (3/5 shared tags).

## Tests

Frontend:

```bash
docker compose run --rm frontend pnpm test
docker compose run --rm frontend pnpm typecheck
```

API:

```bash
docker compose run --rm api php vendor/bin/phpunit
```

Run all checks:

```bash
docker compose run --rm frontend pnpm test
docker compose run --rm frontend pnpm build
docker compose run --rm api php vendor/bin/phpunit
```

## Production Build

Build the frontend:

```bash
docker compose run --rm frontend pnpm build
```

Build both container images:

```bash
docker compose build
```

## Project Structure

```text
api/          Symfony API, Twig preview, sample data
frontend/     Nuxt casino finder
postman/      API examples
```

Sample data: `api/resources/data/assessment.json` (questions, casinos, bonuses, `matchingAnswers`).

## API Contract

`GET /api/assessment` returns:

```json
{
  "questions": [],
  "casinos": []
}
```

## Unfinished work

None for the assessment scope. Optional follow-ups: visual logos/ratings if the API grows those fields, and component-level Vue tests beyond the matching utility.
