# GL Frontend Assessment Starter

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
- Twig preview: http://localhost:8080/twig-preview
- API health check: http://localhost:8080/api/health
- Assessment data: http://localhost:8080/api/assessment

## Implementation Notes

This branch replaces the starter page with a responsive PromoGuy-inspired casino finder. The Nuxt app now loads assessment data from the Symfony API, handles loading, empty and error states, asks the questions one at a time, supports back/next/progress navigation, validates unanswered steps and ranks casinos by the number of selected answers that match each casino's `matchingAnswers`.

The finder is split into focused Vue components for the hero shell, questionnaire flow, option cards, navigation, result celebration, casino bonus cards, modal and shared state messages. Recommendation scoring is isolated in `frontend/app/utils/recommendations.js` and covered by Vitest tests.
It aims to match the PromoGuy style in order to provide a possibility to plug the tool into an existing website and it would feel natural there with minimal adjustments.

The Symfony Twig preview at `/twig-preview` now renders all casino bonuses from the same assessment data using a reusable Twig bonus card partial. Shared PromoGuy assets, fonts, layout tokens and bonus-card styles live under `public-shared` so both the Nuxt frontend and Twig preview can use the same visual language.

The Docker setup was adjusted so both services can serve the shared public assets. The frontend assessment payload guard was also tightened to require the data used by the completed bonus cards, including casino descriptions, feature lists, bonus terms and CTA fields.

Unfinished work: accessibility related testing, maybe a better visualization approach of the search results, responsiveness improvements for all the possible screen ranges.
P.S. I don't like the final look of the bonus cards very much. Ideally, I wanted to make them more like PromoGuy-inspired, and the only reason it was not done - is the specific requirement to keep the style close to Figma. The very same reason lies behind an approach of displaying the search results as a modal. In the best case scenario, I'd like the search results to be displayed inline within the same section in order to make it feel as a single full-fledged system; but since the bonus cards do not match the chosen UI very badly, it was necessary to make such a compromise modal UI.

## Tests

Frontend:

```bash
docker compose run --rm frontend pnpm test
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
api/          Symfony API and sample data
frontend/     Nuxt application
postman/      API examples
```

The sample data is stored in `api/resources/data/assessment.json`. It includes questions, casinos, bonuses and simple matching values.

## API Contract

`GET /api/assessment` returns:

```json
{
  "questions": [],
  "casinos": []
}
```
