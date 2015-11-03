# Scaling

The app is stateless; scale out behind a load balancer. The `code` unique index
keeps inserts safe under concurrency. Cache hot codes if needed.
