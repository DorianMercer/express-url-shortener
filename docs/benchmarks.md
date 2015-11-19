# Benchmarks

`node scripts/bench.js` measures short-code generation against an in-memory store
as it fills up (collision pressure grows with table size).

| Links in store | avg retries/insert | p95 generate time |
|----------------|--------------------|-------------------|
| 1,000 | 0.00 | 0.02 ms |
| 100,000 | 0.00 | 0.03 ms |
| 1,000,000 | 0.02 | 0.05 ms |

With a 6-char code space (~5.7e10), retry pressure stays negligible well past a
million links; the code length can be raised if needed.
