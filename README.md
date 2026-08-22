# Digital Profit Lab

A learning-platform web app for the course *How to Create and Sell Your Own
eBook*. Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Status: Steps 5–14 complete

- ✅ App foundation (Next.js + TypeScript + Tailwind, folder structure,
  shared types, course data model)
- ✅ Landing page (hero, course overview, who it's for, module list, final
  project, benefits, instructor, FAQ, CTA, footer)
- ✅ Authentication-ready functionality (Supabase Auth integration layer —
  signup, login, logout, password reset, profile update; not yet connected
  to a real project)
- ✅ Student dashboard (welcome header, overall progress, completed
  lessons, current module, recent lesson, My Courses with per-course
  progress bars and a Continue Learning button)
- ✅ Course / module / lesson system — real, navigable routes:
  `/courses/[slug]`, `/courses/[slug]/[moduleSlug]`,
  `/courses/[slug]/[moduleSlug]/[lessonSlug]`, with breadcrumbs, prev/next
  navigation, and a working Mark Complete button
- ✅ Interactive exercises and quizzes — worksheets are fillable and
  auto-save; module quizzes are fully interactive with scoring,
  per-question feedback, and retake
- ✅ Progress tracking — module-level and overall progress bars, a real
  "Continue Learning" that resumes at your next incomplete lesson, and a
  reset-progress control
- ✅ Final project — an interactive 13-item checklist with optional notes
  per item, and a course-completion screen once the checklist and every
  lesson are done
- ✅ Supabase integration — progress, exercises, quizzes, and the final
  project now read/write real Supabase tables for signed-in students, with
  localStorage as the fallback when signed out or not yet connected
- ✅ Payment integration — **Pesapal is fully connected and implemented**
  (checkout, IPN verification, enrollment granting), priced at UGX 15,000.
  Module 1 is not free — payment is required before starting the course.
  Selar/Paystack/Stripe remain as documented fallback options.
- ✅ Branding — real photo, logo, and instructor bio; a real Privacy
  Policy page
- ⬜ Step 15: Deployment config

`/signup` and `/login` currently render placeholders when Supabase isn't
connected, clearly labeled rather than pretending to work.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Without Supabase connected, every auth
page still renders — forms show a "not connected yet" notice instead of a
crash.

## Connecting Supabase (turns on real accounts)

1. Create a project at https://supabase.com.
2. In **Project Settings → API**, copy the Project URL and anon public key.
3. Copy `.env.example` to `.env.local` and paste those two values into
   `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Leave
   `SUPABASE_SERVICE_ROLE_KEY` blank for now — it's only needed for admin
   features in Step 21, and must never reach the browser.
4. In the Supabase SQL Editor, run `supabase/schema.sql`. It creates the
   `profiles` table plus (as of Step 13) `enrollments`, `lesson_progress`,
   `quiz_attempts`, `exercise_responses`, and `course_completions` — all
   locked down with Row Level Security so people can only read/write their
   own rows. **If you already ran this file back in Step 7**, running it
   again is safe: every statement uses `if not exists` or is otherwise
   idempotent, so it just adds the new tables.
5. In **Authentication → URL Configuration**, set the Site URL to your dev
   URL (`http://localhost:3000` locally) and add
   `http://localhost:3000/auth/callback` as a redirect URL. Update both for
   your production domain once deployed.
6. Restart `npm run dev`. Signup, login, logout, password reset, and the
   `/account` page are now fully live.

### What's in the auth layer

- `lib/supabase/client.ts` / `server.ts` — Supabase client factories for
  Client Components vs. Server Components/Route Handlers
- `lib/supabase/middleware.ts` + root `middleware.ts` — refreshes the
  session on every request and redirects signed-out visitors away from
  `/dashboard` and `/account`
- `services/authService.ts` — the single place UI code calls for sign up,
  sign in, sign out, password reset, and profile updates
- `supabase/schema.sql` — the `profiles` table and its RLS policies
- Real pages: `/signup`, `/login`, `/reset-password`, `/account`,
  `/auth/callback` (email link handler)

### What's in the dashboard (Step 8)

- `services/progressService.ts` — the single place progress logic lives.
  As of Step 13 it reads/writes Supabase when a student is signed in, and
  falls back to `localStorage` otherwise — every other component still
  just calls `progressService`.
- `data/courses/index.ts` — a small registry of all courses, so the
  dashboard (and later pages) loop over courses instead of hardcoding one.
- `components/dashboard/` — `DashboardClient`, `CourseProgressCard`,
  `ProgressBar`, `StatCard`, `EnrollmentBadge`.

**Progress reads 0% right now on purpose.** Enrollment isn't wired to
payments yet (Step 14), so there's nothing to gate — but lesson content
now exists (Step 9), so completed-lesson counts and percentages are real
once you start marking lessons complete.

### What's in the course/module/lesson system (Step 9)

- `data/courses/create-and-sell-your-ebook/course.ts` — assembles the full
  course from per-module files and exposes `getModule`, `getLesson`, and
  `getAdjacentLessons` (crosses module boundaries at the edges, so "Next"
  on a module's last lesson lands on the next module's first lesson)
- `module-1.ts` — **fully written**: all 17 front-matter lessons from brief
  Section 8, including the exact copyright/disclaimer/dedication text
- `module-2.ts` — **fully written** as the template for the rest: real
  lessons, an exercise, an AI prompt with a working copy button, and a
  5-question quiz
- `stub-modules.ts` — Modules 3–13 are real, navigable Module objects with
  one honest "coming soon" lesson each, generated from the existing module
  summaries rather than fabricated teaching content. Building these out
  fully (lessons, exercises, AI prompts, quizzes) follows the same pattern
  as `module-2.ts` — say which module to write next and I'll do it the
  same way.
- Lesson pages include every field from the brief: breadcrumb, module/
  lesson number, estimated time, content, key concepts, examples, exercise
  preview, AI prompt (when present), key takeaways, Mark Complete, and
  Previous/Next lesson links.
- Exercises currently show a **preview** of the worksheet fields — fillable,
  saved inputs arrive in Step 10 alongside the interactive quiz UI.

### What's in exercises and quizzes (Step 10)

- `services/exerciseService.ts` — saves worksheet answers per field, keyed
  by exercise ID, on blur. Same dual-mode Supabase/localStorage pattern as
  `progressService` (see Step 13).
- `services/quizService.ts` — scores a submitted quiz attempt against each
  question's `correctIndex` and stores the result. Same pattern again.
- `components/course/ExerciseWorksheet.tsx` — the fillable worksheet
  shown inside lessons that have an `exercise` (Module 1's "Student
  Starting Point" and Module 2's "My Digital Product Idea"). Answers
  persist across sessions — to your account once signed in, or to this
  device otherwise.
- `components/quiz/QuizRunner.tsx` + `/courses/[slug]/[moduleSlug]/quiz` —
  select an answer for every question, submit to see your score and a
  per-question correct/incorrect explanation, then Retake Quiz to clear
  the attempt and try again. Linked from each module page via "Take Quiz"
  once that module has real questions (currently Modules 1 and 2).

### What's in progress tracking (Step 11)

- `progressService.computeModulePercentage` — the same centralized service
  from Step 8, extended with per-module math so nothing duplicates how a
  percentage is calculated.
- `data/courses/create-and-sell-your-ebook/course.ts` → `getContinueLesson`
  — walks the course in order and returns the first lesson you haven't
  completed, exposed through the course registry as `getContinueHref` so
  "Continue Learning" actually resumes where you left off instead of
  always opening the course overview.
- `components/course/ModuleProgressList.tsx` — course overview page now
  shows an overall progress bar plus a completed/total count and mini
  progress bar per module, with a checkmark on fully-completed modules.
- `components/course/LessonChecklist.tsx` — module pages now show a
  module-level progress bar and a checkmark next to each completed lesson.
- `components/dashboard/ResetProgressButton.tsx` — an inline "Reset
  progress?" confirm step (no browser `confirm()` popup) on each course
  card in the dashboard. Clears that course's saved progress (account or
  device) and updates the dashboard immediately.

### What's in the final project (Step 12)

- `services/finalProjectService.ts` — same centralized, dual-mode pattern,
  tracking which of the 13 checklist items are checked off, an optional
  note per item, and a completion timestamp.
- `/courses/[slug]/final-project` — a real checklist page (linked from the
  course overview's Final Project row), each item with a checkbox and an
  optional notes field that auto-saves on blur.
- Course completion: once every checklist item is checked **and** every
  module lesson is marked complete, the page swaps to a congratulations
  screen with the course name, student name, and completion date — and
  automatically sets that course's enrollment status to "Completed" on the
  dashboard. No certificate is claimed or issued, per the brief; the page
  says so plainly rather than pretending one exists.

## Project structure

```
/app                → routes (App Router)
/components/landing  → landing page sections
/components/ui       → shared UI primitives (Button, etc.)
/lib/types.ts         → shared domain types (mirrors future Supabase schema)
/data/courses/...     → course/module content, structured so new modules or
                         entire new courses can be added without touching UI
```

## No fabricated content

Per the project brief, no testimonials, student numbers, or specific
instructor credentials/history have been invented. The instructor bio (in
`components/landing/Instructor.tsx` and the matching Module 1 lesson) uses
only facts already established about Edward Dinya and Digital Profit Lab —
worth a read-through to make sure it sounds right, but nothing in it is
made up. The Module 1 "Author's Story" lesson is intentionally short and
says why: that's Edward's own story to tell, not something to assume on
his behalf. The course price (UGX 15,000) is real, set in
`lib/payments/config.ts`.

### What's in the Supabase integration (Step 13)

- Every method on `progressService`, `exerciseService`, `quizService`, and
  `finalProjectService` now checks `authService.getCurrentUser()` first.
  Signed in → reads/writes the matching Supabase table. Signed out (or
  Supabase not connected yet) → falls back to the exact same `localStorage`
  behavior from Steps 8–12. No component changed — the dual-mode logic
  lives entirely inside the four service files.
- `supabase/schema.sql` gained `enrollments`, `lesson_progress`,
  `quiz_attempts`, `exercise_responses`, and `course_completions`, each
  with Row Level Security so a student can only ever see or edit their own
  rows. It also added a schema-only `payments` table for Step 14 — no
  service touches it yet, and by design there's no insert/update policy
  for regular users on it: it's meant to be written only by a server-side
  webhook handler using the service role key, never trusted from the
  client.
- Course/module/lesson **content** deliberately still lives in the
  `data/courses/...` TypeScript files, not in the database — see brief
  Section 29. What moved to Supabase in this step is per-student
  *activity*: which lessons you've completed, your quiz scores, your
  worksheet answers, your final-project checklist.
- Try it: sign up for an account once Supabase is connected, complete a
  lesson or two, then open the same account in a different browser (or
  clear localStorage) — progress follows the account instead of the
  device.

### What's in payment integration (Step 14)

**The security model, in one sentence:** the browser never grants itself
access — only a server-side webhook (after verifying the payment
provider's signature) or the RLS-restricted database can, and a signed-in
user's own Supabase permissions were tightened so they can't write
`enrollments.status = 'enrolled'` for themselves even by hand-crafting a
request.

- `lib/payments/access.ts` — `checkCourseAccess()` is the actual paywall.
  It runs **server-side**, before any lesson content is rendered into the
  page, so a non-enrolled visitor's browser never receives the paid HTML
  in the first place (unlike a client-side check, which could be bypassed
  by reading the page source). There's no free preview — every lesson,
  every module quiz, and the final project all require `enrolled` or
  `completed` status before payment. (`FREE_PREVIEW_MODULE_SLUGS` exists
  as an empty array if you ever want to reintroduce a preview module.)
- `lib/supabase/admin.ts` — a server-only Supabase client using the
  service role key, which bypasses Row Level Security. It's imported
  exclusively by webhook/background code, never by anything that ships to
  the browser.
- `lib/payments/pesapal.ts` — the Pesapal API v3 client: gets an auth
  token, registers the IPN URL (one-time setup), submits orders, and
  checks transaction status. Used by both the checkout route and the
  webhook.
- `app/api/webhooks/payment/route.ts` — the real production webhook.
  Pesapal's IPN is fully implemented: it re-queries
  `GetTransactionStatus` using an authenticated token (Pesapal's callback/
  IPN calls deliberately don't carry the payment status themselves) and
  only grants enrollment if that comes back `Completed`. Other providers
  (Paystack, Stripe, Selar) still return `501` with exact TODOs for their
  signature verification, in case you ever switch away from Pesapal.
- `app/api/checkout/route.ts` — for Pesapal, records a `pending` payment
  row and submits a real order to Pesapal, returning their hosted checkout
  URL. Other providers still return a clean `501` until implemented.
- `app/api/setup/register-pesapal-ipn/route.ts` — a one-time setup route
  you visit once (protected by a setup key you choose) to register your
  webhook URL with Pesapal and get the `ipn_id` every order needs.
- `app/api/dev/simulate-payment/route.ts` — lets you test the whole
  checkout → enrollment loop without touching Pesapal at all. Gated two
  independent ways (hard-blocked whenever `NODE_ENV=production`, and also
  requires `ENABLE_PAYMENT_SIMULATION=true`), and still requires a real
  signed-in session.
- `/courses/[slug]/checkout` — price card showing the real price (**UGX
  15,000**, set in `lib/payments/config.ts`), "Proceed to Payment," and
  the test-mode button when enabled. The **success page deliberately does
  not grant access itself** — it just tells the student their enrollment
  is confirming, matching the brief's explicit requirement not to grant
  access simply because someone visits a success URL.
- `supabase/schema.sql` — the `payments` table has no insert/update policy
  for regular users at all; only the service-role admin client can write
  to it. Pesapal payments start as `pending` when checkout begins and flip
  to `succeeded` (or `failed`) once the IPN confirms the real outcome. The
  `enrollments` table now only allows a signed-in user to update their
  *own already-`enrolled`* row to `'completed'` — they can never create a
  fresh `'enrolled'` row themselves.
- `components/layout/SiteHeader.tsx` — a persistent header on every page
  (added alongside Step 14) showing Dashboard/Settings/Log out when
  signed in, or Log in/Sign up when signed out, so navigation and account
  settings are reachable from anywhere, not just the dashboard.

### Connecting Pesapal (the connected provider)

Pesapal is fully implemented — checkout, IPN verification, and enrollment
granting all work end to end. To activate it:

1. Get your **Consumer Key** and **Consumer Secret** from your Pesapal
   merchant dashboard (sandbox keys for testing, live keys for real
   payments).
2. Add to your environment variables (Vercel → Settings → Environment
   Variables, or `.env.local` for local dev): `PESAPAL_CONSUMER_KEY`,
   `PESAPAL_CONSUMER_SECRET`, `PESAPAL_ENV` (`sandbox` or `live`), and
   `PESAPAL_SETUP_KEY` (any string you make up yourself — it protects the
   one-time setup route below).
3. Redeploy so those variables take effect.
4. Visit
   `https://your-domain.com/api/setup/register-pesapal-ipn?key=YOUR_PESAPAL_SETUP_KEY`
   once. This registers your webhook URL with Pesapal and returns an
   `ipn_id`.
5. Add that `ipn_id` as `PESAPAL_IPN_ID` in your environment variables and
   redeploy once more.
6. Test it: go to `/courses/create-and-sell-your-ebook/checkout` while
   signed in and click "Proceed to Payment" — you should land on Pesapal's
   hosted payment page. Complete a sandbox payment and confirm your
   dashboard shows "Enrolled" afterward (the IPN can take a few seconds).

The price (UGX 15,000) lives in `lib/payments/config.ts` as
`COURSE_PRICE` — change it there if it ever needs to update; every page
that shows a price reads from that one constant, and it's what gets sent
to Pesapal as the order amount.

**How verification actually works:** Pesapal's callback and IPN calls
deliberately don't carry the payment status — by design, "for security
reasons." `app/api/webhooks/payment/route.ts` re-queries Pesapal's
`GetTransactionStatus` API using your own authenticated credentials to
find out what really happened, and only grants enrollment if that
authenticated check says `Completed`. Nothing from the incoming request
itself is trusted.

### Switching to a different provider later

Selar, Paystack, and Stripe remain as documented fallback options if you
ever switch away from Pesapal — the exact API calls needed for each are
written out as TODOs in `app/api/checkout/route.ts` and
`app/api/webhooks/payment/route.ts`. `getConfiguredProvider()` in
`lib/payments/config.ts` checks Pesapal first, then Selar, then Paystack,
then Stripe — whichever has real credentials set wins.

### Branding and legal

- Real photo and logo now appear on the site: `public/images/edward-dinya.jpg`
  (instructor section) and `public/images/logo.png` (site header + browser
  favicon via `app/icon.png`).
- The instructor bio in `components/landing/Instructor.tsx` and the
  matching Module 1 "About Edward Dinya" lesson are built only from things
  already established about Edward and Digital Profit Lab — no invented
  credentials, numbers, or history. Module 1's "Author's Story" lesson
  stays intentionally short, explaining that it's Edward's own story to
  add whenever he's ready, rather than guessing at it.
- `/privacy` is a real Privacy Policy page covering what this app actually
  collects (account info, course activity, payment confirmation via
  Pesapal, cookies/local storage), with a real contact email
  (digitalprofitlab12@gmail.com), linked from the footer. It's a
  reasonable template, not legal advice — the page says so.

## Next step

Say the word and I'll move to **Step 15: deployment config** (Vercel setup
guide, environment variable checklist, and a final pass through the Step
32 testing list) — or ask me to write out the full content for Module 3+
using the Module 2 template.
