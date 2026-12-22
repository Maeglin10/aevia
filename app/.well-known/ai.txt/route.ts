import { AI_TXT } from '@/lib/decouverte-ia'

export const dynamic = 'force-static'

export function GET() {
  return new Response(AI_TXT, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
  })
}
