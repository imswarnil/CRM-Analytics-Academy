/**
 * Community resources for /resources: `resource` submissions a person
 * approved in /admin, newest first. Public and the same for everyone, so it
 * may be cached; the curated list is in app/data/resources.ts and ships with
 * the page. Only the first name and picture of the person who shared it are returned.
 */
import { isResourceType } from '#shared/utils/resources'

// Types the form used before 2026-12-25.
const LEGACY: Record<string, string> = { dataset: 'tool' }

export default defineEventHandler(async (event) => {
  const sql = useDb()
  const rows = await sql`
    select s.id, s.title, s.url, s.description, s.details->>'resType' as res_type, s.created_at, u.name, u.image
    from app.submission s
    left join neon_auth."user" u on u.id::text = s.user_id
    where s.status = 'approved' and s.kind = 'resource' and s.url is not null
      and coalesce(s.details->>'type', 'resource') = 'resource'
    order by s.created_at desc
    limit 300
  `
  setResponseHeader(event, 'cache-control', 'public, max-age=600, stale-while-revalidate=3600')
  return {
    resources: rows.map((r) => {
      const type = LEGACY[String(r.res_type)] ?? String(r.res_type ?? '')
      return {
        id: Number(r.id),
        type: isResourceType(type) ? type : 'article',
        title: r.title as string,
        url: r.url as string,
        note: r.description as string,
        by: String(r.name || 'A learner').trim().split(/\s+/)[0]!,
        added: new Date(r.created_at as string).toISOString().slice(0, 10),
        image: typeof r.image === 'string' && r.image.startsWith('https://') ? r.image : null
      }
    })
  }
})
