# Deploy — Learning Journey OS

## Prerequisites

1. Cloudflare account with Workers enabled
2. Wrangler authenticated: `pnpm wrangler login`
3. workers.dev subdomain created (first visit to Workers dashboard)

## Staging / production deploy

```bash
pnpm release
```

This runs `vite build` and `wrangler deploy` for the Worker named `learning-journey-os` in [`wrangler.jsonc`](../wrangler.jsonc).

## Custom domain (optional)

1. Open Cloudflare dashboard → Workers → `learning-journey-os`
2. Add a custom domain or route
3. Update `SITE.url` in [`src/app/lib/site.ts`](../src/app/lib/site.ts)

## Verify

- `/` — splash with “Enter desktop”
- `/desktop` — full desktop experience
- `/blog/hello-world` — blog deep link
