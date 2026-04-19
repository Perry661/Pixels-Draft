import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import type { Plugin } from 'vite'

function readJsonBody(request: IncomingMessage) {
  return new Promise<Record<string, unknown>>((resolve, reject) => {
    const chunks: Buffer[] = []

    request.on('data', (chunk) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    })

    request.on('end', () => {
      try {
        const rawBody = Buffer.concat(chunks).toString('utf8')
        resolve(rawBody ? JSON.parse(rawBody) : {})
      } catch (error) {
        reject(error)
      }
    })

    request.on('error', reject)
  })
}

function sendJson(response: ServerResponse, statusCode: number, payload: Record<string, unknown>) {
  response.statusCode = statusCode
  response.setHeader('Content-Type', 'application/json')
  response.setHeader('Cache-Control', 'no-store')
  response.end(JSON.stringify(payload))
}

function dataUrlToBlob(dataUrl: string) {
  const [meta, encoded] = dataUrl.split(',')
  const mimeType = meta.match(/data:(.*?);base64/)?.[1] ?? 'image/png'
  const buffer = Buffer.from(encoded, 'base64')
  return new Blob([buffer], { type: mimeType })
}

function cloudflareDraftProxyPlugin(): Plugin {
  return {
    name: 'cloudflare-draft-proxy',
    configureServer(server) {
      server.middlewares.use('/api/generate-draft', async (request, response, next) => {
        if (request.method !== 'POST') {
          response.statusCode = 404
          response.end()
          return
        }

        const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
        const apiToken = process.env.CLOUDFLARE_API_TOKEN
        const modelName = process.env.CLOUDFLARE_MODEL ?? '@cf/black-forest-labs/flux-2-klein-4b'

        if (!accountId || !apiToken) {
          response.statusCode = 204
          response.end()
          return
        }

        try {
          const body = await readJsonBody(request)
          const prompt = String(body.prompt ?? '')
          const mode = String(body.mode ?? 'prompt')
          const generationWidth = Number(body.generationWidth ?? 512)
          const generationHeight = Number(body.generationHeight ?? 512)
          const guidance = Number(body.guidance ?? 4)

          const form = new FormData()
          form.append('prompt', prompt)
          form.append('width', String(generationWidth))
          form.append('height', String(generationHeight))
          form.append('guidance', String(guidance))

          if (mode === 'reference') {
            const referenceImageDataUrl = String(body.referenceImageDataUrl ?? '')

            if (!referenceImageDataUrl) {
              sendJson(response, 400, {
                error: 'Missing reference image',
              })
              return
            }

            form.append('input_image_0', dataUrlToBlob(referenceImageDataUrl), 'reference.png')
          }

          const cloudflareResponse = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${encodeURIComponent(modelName)}`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${apiToken}`,
              },
              body: form,
            },
          )

          const payload = await cloudflareResponse.json() as {
            result?: { image?: string }
            errors?: Array<{ message?: string }>
          }

          if (!cloudflareResponse.ok || !payload.result?.image) {
            sendJson(response, 502, {
              error: payload.errors?.[0]?.message ?? 'Cloudflare image generation failed',
            })
            return
          }

          sendJson(response, 200, {
            imageBase64: payload.result.image,
            mimeType: 'image/png',
            provider: 'cloudflare',
          })
        } catch (error) {
          sendJson(response, 502, {
            error: error instanceof Error ? error.message : 'Cloudflare image generation failed',
          })
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), cloudflareDraftProxyPlugin()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
  },
})
