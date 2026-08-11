# GL Frontend Assessment

Casino finder (Nuxt/Vue + TypeScript) and Twig bonus preview over a Symfony API.

## Run

```bash
docker compose up --build
```

- Frontend: http://localhost:3000
- Twig preview: http://localhost:8081/twig-preview
- API: http://localhost:8081/api/assessment

## Approach

- **Vue (`/`):** loads catalog via BFF `GET /api/assessment`, one question at a time (`useAssessmentQuiz`), ranks casinos by `matchingAnswers` overlap (`matchCasinos`, score > 0), shows Figma-style bonus cards with loading/empty/error states.
- **Twig (`/twig-preview`):** reusable `api/templates/components/bonus_card.html.twig`, no Vue.

## Checks

```bash
docker compose run --rm frontend pnpm test
docker compose run --rm frontend pnpm lint
docker compose run --rm frontend pnpm typecheck
docker compose run --rm frontend pnpm build
docker compose run --rm api php vendor/bin/phpunit
```

GitHub Actions (`.github/workflows/ci.yml`) runs the same gates on every push and pull request:

- `frontend / lint` - `pnpm lint`
- `frontend / typecheck` - `pnpm typecheck`
- `frontend / build` - `pnpm build`
- `php / test` - PHPUnit
- `php / build` - Composer install + validate

## Structure

```text
api/          Symfony API, Twig preview, sample data
frontend/     Nuxt casino finder (TypeScript)
postman/      API examples
```

API port is set to **8081** (instead of the default 8080) for more convenient local development and to avoid conflicts with other services on 8080.
