# Testing

Run `npm test` (`node test/run.js`). The runner loads every `test/*.test.js`.

- `base62.test.js` - encode/decode and a roundtrip sweep
- `store.test.js` - the in-memory store interface
- `shortener.test.js` - happy path, **collision retry** (a fake store forces two
  collisions then succeeds), click counting and custom aliases

No database is required: tests use the in-memory store and fake stores.
