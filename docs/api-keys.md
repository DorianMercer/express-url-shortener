# API keys

Keys are random 32-char hex; only the SHA-256 hash is stored. Send as
`X-Api-Key`. The guard middleware also rate-limits per key.
