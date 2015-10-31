# Security

- API keys stored hashed (SHA-256), shown once on creation
- per-key rate limiting to resist abuse
- short codes are random (not enumerable)
- urls validated as http(s) before storage
