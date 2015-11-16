# Spec

## API
| Method | Path | Purpose |
|--------|------|---------|
| POST | `/api/links` | create a short link (`{url, alias?}`) |
| GET | `/api/links` | list links (newest first) |
| GET | `/api/links/:code/stats` | one link with its click count |
| GET | `/:code` | redirect to the original url (counts a click) |

## Rules
- urls must start with `http://` or `https://`
- codes are 6-character Base62 strings; collisions are retried (max 10)
- an optional `alias` may be supplied; taken aliases return 409
- unknown codes serve the 404 page
