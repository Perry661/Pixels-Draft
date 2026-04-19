# Pixels-Draft
A website to help to start a pixel draft.

## Run locally

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 4173
```

## Optional Cloudflare Workers AI generation

This project now supports an optional Cloudflare text-to-image path during local development.

1. Copy `.env.example` to `.env`
2. Fill in:
   - `CLOUDFLARE_ACCOUNT_ID`
   - `CLOUDFLARE_API_TOKEN`
   - optional `CLOUDFLARE_MODEL`
3. Restart the Vite dev server

Behavior:

- When Cloudflare credentials are available, the app tries Cloudflare first and then pixelates the generated image into an editable draft.
- Uploaded reference images also try a Cloudflare-assisted draft transformation first, then fall back to local pixelation.
- When credentials are missing or Cloudflare fails, the app falls back to the local rule generator.

Cloudflare local proxy path:

- `POST /api/generate-draft`

The current implementation adds this proxy in the Vite dev server. Static builds still keep the local fallback path, so the editor remains usable without any backend.
