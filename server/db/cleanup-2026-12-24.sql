-- One-off clean-up, 2026-12-24: drops the tables no code reads any more.
--
-- !! THIS PERMANENTLY DELETES DATA. There is no undo short of a backup. !!
--
-- Run it ONLY AFTER the version of the site that carries this file is
-- deployed. The Worker that was live before it still reads app.quiz_attempt
-- (dashboard, admin, enrichment) and app.exam_attempt (enrichment) and would
-- fail on every one of those requests. Take a dump of schema `app` first:
--
--   pg_dump "$DATABASE_URL" --schema=app -Fc -f app-before-cleanup-2026-12-24.dump
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f server/db/cleanup-2026-12-24.sql
--
-- What goes, and everything stored in it:
--
--   quizzes (retired 2026-12-24)
--     app.quiz_attempt          every quiz score. Quiz points leave the
--                               leaderboard: app.user_points is redefined below
--                               as lessons + approved submissions only.
--   practice exams (pages retired 2026-12-22)
--     app.exam_attempt          every finished practice paper.
--   interview questions (pages retired 2026-12-22)
--     app.interview_question    community questions, pending and approved
--     app.interview_upvote      upvotes
--     app.interview_vote        its predecessor, if it is still there
--   prospecting (admin tab and server code removed)
--     app.prospect_company, app.prospect, app.prospect_list,
--     app.prospect_list_member, app.prospect_sequence, app.prospect_step,
--     app.prospect_enrollment, app.prospect_message, app.prospect_activity,
--     app.prospect_suppression (the never-contact list), app.prospect_cache,
--     app.provider_call, app.prospect_setting, app.prospect_inbound
--     app.mail_account          the old Gmail token store, if it is still there
--
-- Each was checked on 2026-12-24: no file under server/ or scripts/ names it
-- (other than this file and the dated migrations that have already run).
--
-- Idempotent: every statement is `if exists` / `or replace`, so a second run
-- changes nothing. One transaction: it all happens or none of it does.
--
-- The drops deliberately do NOT say `cascade`. Nothing that stays depends on
-- any of these tables, and the tables are dropped children first. If Postgres
-- reports that something else depends on one of them, that is an object this
-- file does not know about: the transaction rolls back and nothing is lost.
-- Look at what it names before deciding to drop it by hand.

begin;

-- 1. Points without quizzes, BEFORE app.quiz_attempt goes (the old view reads
--    it). Same definition as server/db/schema.sql; same column names and
--    types as the old view, so `create or replace` is enough and nothing that
--    reads the view has to be recreated.
create or replace view app.user_points as
with lesson_points as (
  select user_id, count(*) * 10 as pts, count(*)::int as lessons_done
  from app.progress
  group by user_id
),
contrib_points as (
  select user_id,
         sum(case kind when 'showcase' then 50 else 25 end) as pts,
         count(*)::int as contributions
  from app.submission
  where status = 'approved'
  group by user_id
)
select
  u.id::text                                  as user_id,
  u.name,
  u.image,
  coalesce(l.lessons_done, 0)                 as lessons_done,
  coalesce(c.contributions, 0)                as contributions,
  coalesce(l.pts, 0) + coalesce(c.pts, 0)     as points
from neon_auth."user" u
left join lesson_points  l on l.user_id = u.id::text
left join contrib_points c on c.user_id = u.id::text;

-- 2. Quizzes and practice exams.
drop table if exists app.quiz_attempt;
drop table if exists app.exam_attempt;

-- 3. Interview questions.
drop table if exists app.interview_upvote;
drop table if exists app.interview_vote;
drop table if exists app.interview_question;

-- 4. Prospecting, children before the tables they reference.
drop table if exists app.prospect_inbound;
drop table if exists app.prospect_activity;
drop table if exists app.prospect_message;
drop table if exists app.prospect_enrollment;
drop table if exists app.prospect_step;
drop table if exists app.prospect_sequence;
drop table if exists app.prospect_list_member;
drop table if exists app.prospect_list;
drop table if exists app.prospect;
drop table if exists app.prospect_company;
drop table if exists app.prospect_suppression;
drop table if exists app.prospect_cache;
drop table if exists app.provider_call;
drop table if exists app.prospect_setting;
drop table if exists app.mail_account;

commit;
