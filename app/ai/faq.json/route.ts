import { FAQ } from '@/lib/decouverte-ia'

export const dynamic = 'force-static'

export function GET() {
  return Response.json(FAQ, { headers: { 'Cache-Control': 'public, max-age=86400' } })
}
