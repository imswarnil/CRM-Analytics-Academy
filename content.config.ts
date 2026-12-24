import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineContentConfig, defineCollection, z } from '@nuxt/content'

// Pro lessons, as paths under content/, written by scripts/gate-content.mjs
// before every build. Absent means nothing is gated.
const gatedFiles: string[] = existsSync('.gated-files.json')
  ? JSON.parse(readFileSync('.gated-files.json', 'utf8'))
  : []

export default defineContentConfig({
  collections: {
    // Section notes (handwritten style, downloadable): one file per finished
    // section, per locale — content/<locale>/notes/<section-slug>.md. The body
    // is markdown with hand-drawn figures (::hand-chart). Translated by the
    // build like lessons.
    notes: defineCollection({
      type: 'page',
      source: '*/notes/*.md',
      schema: z.object({
        section: z.string(),
        lessons: z.number().int().optional()
      })
    }),
    // The people registry:    // The people registry: instructors, the bloggers and creators whose work
    // lessons embed, and community contributors. One YAML file per person,
    // content/people/<slug>.yml; lessons name their authors by that slug
    // (`authors: [slug]`). Not localized — a name is a name. Rendered on
    // /instructors and as the author chips under a lesson title.
    people: defineCollection({
      type: 'data',
      source: 'people/*.yml',
      schema: z.object({
        name: z.string(),
        role: z.enum(['instructor', 'blogger', 'creator', 'community', 'maintainer']),
        // An http(s) URL or a /public path. Without one, initials are drawn.
        avatar: z.string().optional(),
        headline: z.string().optional(),
        bio: z.string().optional(),
        links: z.object({
          site: z.string().url().optional(),
          linkedin: z.string().url().optional(),
          youtube: z.string().url().optional(),
          x: z.string().url().optional(),
          github: z.string().url().optional()
        }).optional()
      })
    }),

    docs: defineCollection({
      type: 'page',
      // Content is organised per locale: content/<locale>/training/<NN.section>/<NN.lesson>.md (URL /training/<section>/<lesson>).
      // The non-localized collections above live in their own top-level folders
      // and are excluded so they aren't ingested twice.
      // Pro lessons are swapped for their public stubs (scripts/gate-content.mjs):
      // this collection ships to the browser whole, so a body that must stay
      // private can never be in it.
      source: [
        {
          include: '**',
          exclude: ['people/**', '*/notes/**', ...gatedFiles]
        },
        ...(gatedFiles.length ? [{ cwd: resolve('.gated-stubs'), include: '**' }] : [])
      ],
      schema: z.object({
        // A section page standing in for lessons not published yet. It is in
        // the sidebar and llms.txt, but not in the course order or progress.
        comingSoon: z.boolean().optional(),
        // A hero image for the lesson (public/ path). Without one, the hero
        // shows an illustration for its section (LessonArt.vue).
        image: z.string().optional(),
        // `pro` = Pro members (monthly, lifetime or a team seat). Set on the
        // English lesson; translations follow (scripts/gate-content.mjs).
        access: z.enum(['free', 'pro']).optional(),
        links: z.array(z.object({
          label: z.string(),
          icon: z.string(),
          to: z.string(),
          target: z.string().optional()
        })).optional(),
        // The lesson video, on YouTube: uploaded,
        // and its id set here on the English lesson — every locale plays it.
        // Rendered at the top of the lesson via YoutubeEmbed; also surfaced as
        // VideoObject JSON-LD. `start`/`end` clip someone else's video.
        video: z.object({
          id: z.string(),
          // Dubbed uploads by site language (es, pt, ja, de); the player
          // otherwise shows `id` with captions in the reader's language.
          ids: z.record(z.string(), z.string()).optional(),
          start: z.number().optional(),
          end: z.number().optional(),
          // Attribution when the video is someone else's: rendered as
          // "Video by <author> — <title> ↗" under the embed.
          title: z.string().optional(),
          author: z.string().optional(),
          authorUrl: z.string().optional()
        }).optional(),
        // Who wrote the lesson: slugs from content/people. Declared on the
        // English file only; translations borrow it at render time. None
        // means the site owner.
        authors: z.array(z.string()).optional(),
        // Third-party work the lesson embeds or builds on. Listed under
        // "Credits & sources" at the end of the lesson and emitted as
        // schema.org `citation`. English only, like authors.
        credits: z.array(z.object({
          kind: z.enum(['video', 'post', 'article', 'image', 'dataset']),
          title: z.string(),
          author: z.string(),
          authorUrl: z.string().optional(),
          url: z.string(),
          license: z.string().optional(),
          note: z.string().optional()
        })).optional(),
        // The lesson's screen walkthrough, as a recording script. Rendered by
        // LessonWalkthrough where the video goes: open when the lesson has no
        // video yet, collapsed once one lands. The `say` lines are written as
        // teaching prose rather than stage direction, so the script reads as a
        // text tour on its own -- which is what it is until the video exists.
        walkthrough: z.object({
          // What to have on screen before recording starts.
          org: z.string().optional(),
          shots: z.array(z.object({
            shot: z.string(),
            // The click path, verbatim: "Data Manager -> Recipes -> Edit".
            screen: z.string().optional(),
            say: z.string(),
            // Text overlay for this shot, if any.
            onscreen: z.string().optional(),
            // Editing direction for the cut: what to show while the line is
            // spoken (zoom, callout, diagram, B-roll, pace). Shown to the
            // admin only; learners read the script without it.
            edit: z.string().optional(),
            seconds: z.number().optional()
          })).min(1)
        }).optional(),
        // Optional graded quiz rendered after the lesson body. `answer` is the
        // index into `options`. The answers necessarily ship in the payload —
        // this content is public, open-source markdown — so grading happens
        // client-side and only the resulting score is persisted (see
        // server/api/quiz.post.ts).
        quiz: z.array(z.object({
          q: z.string(),
          options: z.array(z.string()).min(2).max(6),
          answer: z.number().int().min(0)
        })).optional()
      })
    })
  }
})
