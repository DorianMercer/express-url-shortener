# 0001 - Random Base62 short codes

## Status
Accepted

## Context
We need short, URL-safe codes. Two options:
1. encode an auto-incrementing id with Base62 (short, but sequential and guessable)
2. generate a random Base62 code and retry on collision

## Decision
Use random 6-character Base62 codes with collision retry (max 10 attempts).
62^6 is ~56.8 billion combinations, so collisions are rare until the table is
very large, and codes are not guessable/enumerable.

## Consequences
- needs a uniqueness check per insert (indexed `code` in Mongo)
- a unique index makes the retry safe under concurrency
