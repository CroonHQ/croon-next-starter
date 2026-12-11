import { createHmac, timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'

interface Delivery {
  events: { event: string; record?: { id: string; model: string } }[]
}

/** The models this site reads, each with its own cache tag. */
const MODELS = ['home', 'article', 'author']

/**
 * Receives Croon's webhook, checks its signature, and expires the cache tags
 * of the models that changed, so their pages refresh on their next visit.
 */
export async function POST(request: Request) {
  const secret = process.env.CROON_WEBHOOK_SECRET

  if (!secret) throw new Error('CROON_WEBHOOK_SECRET is not set')

  const body = await request.text()
  const timestamp = request.headers.get('x-croon-timestamp') ?? ''
  const signature = request.headers.get('x-croon-signature') ?? ''
  const expected = `sha256=${createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex')}`
  const fresh = Math.abs(Date.now() / 1000 - Number(timestamp)) < 300
  const expectedBytes = Buffer.from(expected)
  const signatureBytes = Buffer.from(signature)
  const valid =
    fresh &&
    expectedBytes.length === signatureBytes.length &&
    timingSafeEqual(expectedBytes, signatureBytes)

  if (!valid) return Response.json({ error: 'Invalid signature' }, { status: 401 })

  if (!body) {
    return Response.json({ error: 'Set the webhook to send a JSON body' }, { status: 400 })
  }

  const { events } = JSON.parse(body) as Delivery
  // A long burst lists only its first events and ends with this one, so it refreshes every model.
  const changed = events.some(({ event }) => event === 'events.omitted')
    ? MODELS
    : MODELS.filter((model) => events.some(({ record }) => record?.model === model))

  for (const model of changed) revalidateTag(`croon-${model}`, { expire: 0 })

  return Response.json({ revalidated: changed })
}
