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

## Finished Test Task

I have completed the test task.

Overview:

1. Home Page: Added a link to a search page featuring a stepper form designed to collect user answers.
2. Filtering & Display: User inputs are processed to filter the results, rendering the appropriate casino card.
3. Twig Template: Integrated the casino card component and iterated through the casino data array to dynamically render bonuses.

For visual details, please see the screenshots below:

![Stepper 1 step](./screenshots/1.png "Stepper frist step")
![Stepper 2 step](./screenshots/2.png "Stepper second step")
![Casino card](./screenshots/3.png "Casino card")
![Casino card mobile](./screenshots/4.png "Casino card mobile")
![Twig Casino cards lg](./screenshots/5.png "Twig Casino cards lg")
![Twig Casino cards md](./screenshots/6.png "Twig Casino cards md")
![Twig Casino cards sm](./screenshots/7.png "Twig Casino cards sm")