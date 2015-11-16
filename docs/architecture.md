# Architecture

```
src/
  core/
    base62.js        encode/decode integers <-> Base62 strings
    shortener.js     random code generation, collision retry, resolve, aliases
  store/
    memory-store.js  in-memory store (dev + tests)
    mongo-store.js   MongoDB store (production)
app.js               express app: API + redirect
server.js            http entry point
public/              browser UI (shorten, dashboard, 404)
test/                node test runner + unit tests
```

The store is an interface (`exists`, `save`, `get`, `incrementClicks`, `all`),
so the core logic is independent of MongoDB and is unit tested with the in-memory
store. The store is chosen at startup from `MONGO_URL`.
