import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    // The people registry: instructors, the bloggers and creators whose work
    // lessons embed, and community contributors. One YAML file per person,
    // content/people/<slug>.yml; lessons name their authors by that slug
    // (`authors: [slug]`). Rendered on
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
      // Lessons: content/en/training/<NN.section>/<NN.lesson>.md (URL /training/<section>/<lesson>).
      // The collections above are excluded so they aren't ingested twice.
      source: {
        include: '**',
        exclude: ['people/**']
      },
      schema: z.object({
        // A section page standing in for lessons not published yet. It is in
        // the sidebar and llms.txt, but not in the course order or progress.
        comingSoon: z.boolean().optional(),
        // A hero image for the lesson (public/ path). Without one, the hero
        // shows an illustration for its section (LessonArt.vue).
        image: z.string().optional(),
        links: z.array(z.object({
          label: z.string(),
          icon: z.string(),
          to: z.string(),
          target: z.string().optional()
        })).optional(),
        // The lesson video, on YouTube: uploaded, and its id set here.
        // Rendered at the top of the lesson via YoutubeEmbed; also surfaced as
        // VideoObject JSON-LD. `start`/`end` clip someone else's video.
        video: z.object({
          id: z.string(),
          start: z.number().optional(),
          end: z.number().optional(),
          // Attribution when the video is someone else's: rendered as
          // "Video by <author> — <title> ↗" under the embed.
          title: z.string().optional(),
          author: z.string().optional(),
          authorUrl: z.string().optional()
        }).optional(),
        // Who wrote the lesson: slugs from content/people. None means the
        // site owner.
        authors: z.array(z.string()).optional(),
        // Third-party work the lesson embeds or builds on. Listed under
        // "Credits & sources" at the end of the lesson and emitted as
        // schema.org `citation`.
        credits: z.array(z.object({
          kind: z.enum(['video', 'post', 'article', 'image', 'dataset']),
          title: z.string(),
          author: z.string(),
          authorUrl: z.string().optional(),
          url: z.string(),
          license: z.string().optional(),
          note: z.string().optional()
        })).optional(),
        // The lesson's screen walkthrough, as a recording script. Not shown on
        // the page; it feeds the HowTo structured data and the lesson length.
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
            // spoken (zoom, callout, diagram, B-roll, pace).
            edit: z.string().optional(),
            seconds: z.number().optional()
          })).min(1)
        }).optional()
      })
    })
  }
})
