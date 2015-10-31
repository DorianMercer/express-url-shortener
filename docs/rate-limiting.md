# Rate limiting

A token-bucket limiter (`src/core/rate-limiter.js`) caps requests per API key.
Capacity is the burst size; tokens refill at a fixed rate. See the algorithm diagram.
