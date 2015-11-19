# express-url-shortener

A URL shortener: turn long links into short Base62 codes, redirect visitors and
track click analytics.

## How it works

Short codes are random 6-character Base62 strings. Before saving, the generator
checks the store for a collision and retries (up to 10 times). See
`docs/architecture.md` and the ADR in `docs/decisions/`.

## Run

    npm install
    MONGO_URL=mongodb://localhost:27017/shortener npm start

Without `MONGO_URL` the app uses an in-memory store (handy for local dev).

## More features

Beyond core shortening: click **analytics** (referrers, daily), **link
expiration**, **tags/folders**, **custom domains**, **API keys**, **token-bucket
rate limiting**, **webhooks**, **QR codes** and **bulk CSV import**. The feature
modules live in `src/core/` and are each unit tested.

## Test

    npm test

The Base62 codec and the shortener live in `src/core/` and are unit tested with
plain Node (no database needed).


## Screenshots

| Create a link | Dashboard |
|---------------|-----------|
| ![Create](docs/screenshots/create-link.png) | ![Dashboard](docs/screenshots/dashboard.png) |

| Link analytics | Not found |
|----------------|-----------|
| ![Stats](docs/screenshots/stats.png) | ![404](docs/screenshots/not-found.png) |

### Short-code algorithm and data model

| Base62 + collision retry | Data model |
|--------------------------|------------|
| ![Algorithm](docs/screenshots/algorithm.png) | ![Schema](docs/screenshots/db-schema.png) |
