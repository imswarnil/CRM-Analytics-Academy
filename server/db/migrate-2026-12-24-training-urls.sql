-- 2026-12-24: /course became /training (the page and every lesson under it).
--
-- Every stored path that starts with /course (optionally after a locale
-- prefix) is rewritten to /training. Idempotent: a rewritten path no longer
-- matches. Tables keyed by (user, path) first drop an old row whose new form
-- already exists, so the update cannot collide. Until it has run, the Worker
-- reads /course paths as /training ones (currentLessonPath in
-- shared/utils/coursePaths.ts; comments query both).
--
--   psql "$DATABASE_URL" -f server/db/migrate-2026-12-24-training-urls.sql

begin;

create or replace function pg_temp.training_url(p text) returns text language sql immutable as $$
  select regexp_replace(p, '^(/(?:en|es|de|pt|fr|ja|hi))?/course(?=/|$|[?#])', '\1/training')
$$;

-- progress: (user_id, lesson_path) is the key.
delete from app.progress o
 where pg_temp.training_url(o.lesson_path) <> o.lesson_path
   and exists (select 1 from app.progress n where n.user_id = o.user_id and n.lesson_path = pg_temp.training_url(o.lesson_path));
update app.progress set lesson_path = pg_temp.training_url(lesson_path)
 where pg_temp.training_url(lesson_path) <> lesson_path;

-- bookmark: (user_id, lesson_path) is the key.
delete from app.bookmark o
 where pg_temp.training_url(o.lesson_path) <> o.lesson_path
   and exists (select 1 from app.bookmark n where n.user_id = o.user_id and n.lesson_path = pg_temp.training_url(o.lesson_path));
update app.bookmark set lesson_path = pg_temp.training_url(lesson_path)
 where pg_temp.training_url(lesson_path) <> lesson_path;

-- quiz attempts and comments: no uniqueness on the path.
update app.quiz_attempt set lesson_path = pg_temp.training_url(lesson_path)
 where pg_temp.training_url(lesson_path) <> lesson_path;
update app.comment set lesson_path = pg_temp.training_url(lesson_path)
 where pg_temp.training_url(lesson_path) <> lesson_path;

-- Milestone events and first-touch landing pages.
update app.event set path = pg_temp.training_url(path)
 where pg_temp.training_url(path) <> path;
update app.lead set landing = pg_temp.training_url(landing)
 where landing is not null and pg_temp.training_url(landing) <> landing;

-- Email journeys: `stalled` is sent once per lesson, keyed by its path in ref.
delete from app.email_sent o
 where o.journey = 'stalled' and pg_temp.training_url(o.ref) <> o.ref
   and exists (select 1 from app.email_sent n
               where n.user_id = o.user_id and n.journey = o.journey and n.step = o.step and n.ref = pg_temp.training_url(o.ref));
update app.email_sent set ref = pg_temp.training_url(ref)
 where journey = 'stalled' and pg_temp.training_url(ref) <> ref;

commit;
