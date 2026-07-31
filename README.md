# GL Casino Finder

## Project Description

This project is a responsive casino finder built with Nuxt, Vue and Symfony.
It guides the user through one question at a time, validates each step and ranks
the available casinos according to the selected answers. The Symfony API is the
source of the questions, casino details and bonus data.

The project also includes a separate Symfony-rendered preview at
`/twig-preview`. It displays every available casino bonus with reusable Twig
templates and does not depend on Vue.

## Architecture and Design Decisions

### Component layers

The Vue interface is divided into three component layers:

1. **Base components** contain small reusable UI elements such as buttons,
   answer options, information blocks and progress steps.
2. **Feature components** combine those building blocks into complete pieces of
   the casino finder, such as the questionnaire, navigation, progress indicator
   and recommendation cards.
3. **The page layer** connects the data and finder state to those feature
   components and decides whether to show the loading, error, empty,
   questionnaire or recommendation view.

This separation keeps the page easy to read while avoiding a single component
with too many responsibilities. It also avoids making every small piece overly
generic: components are extracted when they represent a repeated UI pattern or
an independently understandable part of the finder.

The Twig preview follows the same principle on the server. Each casino is
rendered through a reusable bonus-card partial while the page template remains
responsible for the overall list and empty state.

### Composables and data flow

`useAssessment` owns assessment-data fetching and the derived loading and empty
states. Keeping this work outside the page prevents the page from depending on
the details of `useFetch` and provides one reusable source if assessment data is
needed by another page in the future.

The browser requests assessment data through Nuxt's `/api/assessment` endpoint
instead of calling Symfony directly. This keeps the browser request same-origin,
centralizes the configurable Symfony base URL and gives Nuxt a clear runtime
boundary at which to validate the response before Vue consumes it. As a result,
the frontend is less dependent on a particular deployment URL or browser CORS
configuration.

`useCasinoFinder` owns the reactive workflow: the active question, selected
answers, validation, navigation and transition to the recommendation stage.
Keeping this state in a composable separates interaction logic from rendering
and allows the components to focus on their inputs and events.

Casino ranking remains a plain TypeScript utility rather than a composable. The
algorithm has no lifecycle or reactive state of its own: it receives casinos and
selected answers and returns a new ranked result. Keeping it as a pure function
makes it deterministic, independently testable and usable outside a Vue
component. Tied scores retain the order supplied by the API, and the source
casino array is not mutated.

The resulting frontend flow is:

```text
Symfony API
  -> Nuxt assessment endpoint
  -> runtime payload validation
  -> useAssessment
  -> useCasinoFinder
  -> ranking utility
  -> Vue components
```

### Recommendation ranking

Each selected answer is compared with a casino's `matchingAnswers` values. A
casino receives one point for every match, and the results are ordered from the
highest score to the lowest. Casinos with equal scores retain their original API
order, which keeps the result deterministic. Every casino remains visible, with
the highest-ranked result presented first as the recommendation.

### TypeScript

The frontend was proactively migrated to TypeScript even though the assessment
did not explicitly require it. TypeScript is valuable in a Vue application
regardless of its current size: small applications can grow, and mistakes in an
API contract or component interface are still costly even when there are only a
few files.

The shared types provide a single source of truth for the Symfony payload,
component props, selected answers and recommendations. In particular, answer
identifiers are represented by a union of the available option identifiers.
This connects question options to casino matching values at compile time rather
than treating every identifier as an unrelated string. The migration also
provides safer refactoring, clearer editor assistance and more explicit
component contracts without relying on `any`.

### Visual direction

The starter project already included a deliberate dark theme, fonts, page
background and decorative treatment. Those choices were retained and expanded
because they give the finder a consistent identity and may represent the visual
context in which the finished feature is expected to appear.

The Figma design was followed for the structure and visual hierarchy of the
bonus cards: grouped casino information, feature blocks, offer emphasis,
spacing and a clear call to action. Its colors were not copied exactly because
placing a separate light-green visual system on top of the supplied theme would
make the questionnaire and recommendations feel like unrelated products.
Instead, the layout stays close to the reference while its colors are expressed
through the existing theme.

The Figma reference also contains elements such as casino logos and coupon-code
areas that are not present in the API payload. These were intentionally not
invented or hardcoded. Rendering fictional coupon codes or logos would make the
interface misleading, weaken the API-driven architecture and conflict with the
requirement to avoid hardcoded content. The cards therefore use every relevant
field that is supplied and omit unsupported fields.

### Plain CSS instead of Tailwind

The interface uses plain CSS organized into tokens, foundational styles and
component-specific files. This keeps the existing visual foundation, makes the
responsive rules explicit and allows both Vue and Twig to use the same design
language without introducing another abstraction.

Tailwind can be useful for a larger product with an established utility-based
design system, but adding it here would introduce a dependency and additional
configuration without solving a problem the existing CSS could not handle.
CSS custom properties already provide reusable theme values, while the
component-oriented file structure keeps the styles modular and maintainable.
This choice also follows the assessment's direction to avoid unnecessary
dependencies.

### Focused additional tests

The assessment asks for the existing test and build workflow to remain working;
it does not require a large new test suite. Two focused additions provide useful
confidence without over-engineering the project:

- Ranking tests cover the custom business rule that selected answers affect the
  result, including score order, stable ties and source-array immutability.
- The Twig integration test verifies that the preview renders the number of
  cards and calls to action supplied by the assessment catalog.

These tests protect the two pieces of behavior most specific to the solution
while leaving visual and framework behavior to the existing build checks and
manual responsive review.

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
docker compose run --rm frontend pnpm typecheck
docker compose run --rm frontend pnpm build
docker compose run --rm api php vendor/bin/phpunit
docker compose run --rm api php bin/console lint:twig templates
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
