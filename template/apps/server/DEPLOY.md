# Render Deployment Guide — `apps/server`

## Service Configuration

| Setting            | Value                                        |
| ------------------ | -------------------------------------------- |
| **Runtime**        | Node                                         |
| **Region**         | Choose closest to your users                 |
| **Branch**         | `master` (or your production branch)         |
| **Root Directory** | `apps/server`                                |
| **Build Command**  | `pnpm install && pnpm --filter server build` |
| **Start Command**  | `node dist/index.mjs`                        |

---

## Environment Variables

Add the following in **Render → Service → Environment**:

```
PORT                        # Injected automatically by Render, do not set manually
CORS_ORIGIN                 # e.g. https://<your-deployment-url>
# ...add any other vars from @{{APP_NAME_LOWER}}/env/server here
```

> `PORT` is injected automatically by Render at runtime — do not add it to your env schema or Render's environment variables panel.

---

## Notes

- **Free tier** — service spins down after 15 minutes of inactivity (~50s cold start on next request).
- `tsdown` is configured with `outDir: "./dist"` and `noExternal: [/@{{APP_NAME_LOWER}}\/.*/]`, so all internal workspace packages are bundled into the output — no extra install steps needed at runtime.
- Render runs the build from the repo root but prefixes `apps/server/` to the start command automatically.

---

## Redeploy

Render auto-deploys on every push to your configured branch. To trigger a manual redeploy:

1. Go to your service dashboard on Render
2. Click **Manual Deploy → Deploy latest commit**
