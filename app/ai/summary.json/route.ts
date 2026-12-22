import { RESUME } from '@/lib/decouverte-ia'

export const dynamic = 'force-static'

export function GET() {
  return Response.json(RESUME, { headers: { 'Cache-Control': 'public, max-age=86400' } })
}
