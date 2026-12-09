# Harness — STATE

Source of truth for the V6 verification/commit session. Update after every step.

## Environment
- Repo (CANONICAL): `C:/Users/light/Documents/New OpenCode Project/portfolio-clean` (branch `v6-redesign`, do NOT push/deploy).
- Remote: `origin` = `https://github.com/Amirue/portfolio.git` (fixed this session — it was misconfigured
  to the local retired repo). Live branch is **`master`**; pushing to master deploys amiruan.site via
  Cloudflare Pages. `v6-redesign` is a descendant of master, so `git push origin v6-redesign:master`
  is a clean fast-forward.
- **DEPLOYED 2026-10-14:** `v6-redesign` fast-forwarded to master (`e9ae961..649fa58`, 26 commits).
- RETIRED: `C:/Users/light/Documents/New OpenCode Project/portfolio-astro` was the earlier copy; it
  diverged and must NOT be re-adopted — all V6 work lives in portfolio-clean. Its only unique content
  (local-.docx resume links in `src/pages/index.astro` + untracked `public/resume/amiruddin-zulkifli-resume.docx`)
  was superseded by portfolio-clean's WordPress-hosted PDF; nothing unique remains.
  **NOT being renamed — decided 2026-10-13.** The earlier plan to rename it to
  `portfolio-astro-ARCHIVED` is dropped; the folder is simply left as-is. (It also isn't
  mechanically possible while OpenChamber runs: both opencode hosts respawn Pen
  (`mcp-server-windows-x64.exe`, `--agent openCodeCLI`) with the old dir as cwd, which holds
  the directory handle — and reopening the apps re-creates the hold rather than releasing it.)
  A marker file `portfolio-astro/ARCHIVED.md` stands in its place and points readers here.

  **WORKING CONVENTION: every session on this project uses `portfolio-clean` only.** If you
  are an agent and your cwd or file path says `portfolio-astro`, you are in the wrong repo —
  switch to `portfolio-clean` before doing anything.
- Dev server: `node harness/dev.mjs start|stop|restart|status` (detached; kills :4321 first, process-tree
  kill + re-scan port up to 3x, prints one line "up <code>" / "failed: <reason>"). URL http://localhost:4321.
  The user starts/stops it themselves now — don't manage it.
- Local WP (Laragon): MySQL `mysqld` + Apache `httpd`; root `C:/laragon/www/portfolio-wp`;
  API `http://localhost/portfolio-wp/wp-json/wp/v2`; work slugs (6): ai-kiosk-interface, headless-commerce,
  fintech-dashboard, ai-knowledge-assistant, automated-printing, brand-website-redesign.
- Tools: `harness/check.mjs` (health, <=10 lines), `harness/probe-html.mjs` (static counts),
  `harness/crawl.mjs` (link crawl). Logs -> `harness/logs/`.

## Job 1 — verification results
Desktop 1440 (browser, emulate 1440x900): w=1440 docW=1425
- `/` 200; glow=4; tiles 15/15 visible; `.tooltabs` display:none; `.what__grid` = 389.6px x3 (3 col);
  5 `.pentry`; hover `.bench__axis[4]` -> 15/15 visible + label "BACKEND" + row `.is-active`=[4];
  `.pathpin.is-pinned`=true; `.pathpin__stage` position=sticky; exactly 1 `.pentry.is-active`. ALL PASS.

Mobile 390 (emulate 390x844): w=390 docW=390
- `.pathpin.is-pinned`=true; wrapper height 3798px; `.pathpin__stage` 844px, sticky;
- `.what__grid` scrollable (scrollW 894 > clientW 350); first card left=20 (flush);
- `.tooltabs` display:flex; CTA line transition-delay 0s / 0.16s / 0.32s; no horiz overflow. PASS.
- Panel wiring PASS: axis2 -> "AI / LLM" + tab 2; axis4 -> "BACKEND" + tab 4; tab1 -> "WORDPRESS".
- **(was FAIL, now FIXED) mobile tool tiles: 15 visible, expected 3 (active axis only).**
  Root cause: `.tool { display:flex }` (index.astro:666) overrides the `[hidden]` attribute the JS sets.
  Fix `.tool[hidden] { display:none; }` (index.astro:671) was added OUTSIDE this session (after the first
  commit `d838136`, so it was NOT in that commit). Re-verified at 390: initial axis0 = 1 axis / 3 tiles,
  hover axis2 -> 3 tiles, tab1 -> 3 tiles, docW 390 (no overflow). Committed as `fix(toolbox): …`.

Both:
- `/contact`: glow=1, .band=1, .chero=1, .closing=0, .ft=1. PASS (CTA removed; hero/marquee/footer share gradient).
- CTA stagger PASS: forcing `.is-in` -> t120 line0=72.7 / others 133.86; t240 28.9/97.9/133.86;
  t360 10.3/35.8/114.6; done 0/0/0. Different times + different mid-flight transforms.
- Dead links PASS: crawl 16 links, 16 ok / 0 fail (seeds /, /work, /gallery, /services, /contact, /work/ai-kiosk-interface/).
- Old design PASS: no `<!DOCTYPE` in src/pages; no refs to assets/css|js legacy files; all 8 pages import layout/Base.astro.
- Build PASS: `npm run build` exit 0, 15 pages.

## Notes / caveats
- Embedded browser (pencil) cannot scroll (window.scrollTo + wheel both no-op; no lock class) — an
  embedding artifact, not a page bug. Reveal/animation verified by firing `.is-in` directly.
- Earlier work-detail 404s = stale module graph (server started while WP down); fixed by WP up + dev restart.
- `data-axis` (20) and `is-pinned` (18) static string counts are noisy; use real selectors
  (`#axesGrid .tool[data-axis]`, `.pathpin.is-pinned`).

## Open (do NOT guess)
- (resolved) Contact email: user confirmed `amiruan12@gmail.com`. Build already uses it on all
  surfaces (contact.astro:6, ClosingCTA.astro:8, Footer.astro:8) — no code change.
- (resolved) "Ask AI" terminal + "UX Pathfinder": absent from src/ — already dropped in the V6 rebuild.
- (resolved) Footer socials: build already matches the design's four — Instagram, LinkedIn, GitHub,
  Email (Footer.astro:4-9). GitHub href `github.com/Amirue` confirmed correct by user; HANDOFF §5's
  `github.com/amiruan` is outdated (design/ is read-only, so left as-is).
- (resolved) Resume: DOWNLOAD RESUME now points at the user-supplied PDF
  `https://wp.amiruan.site/wp-content/uploads/2026/10/Resume_Muhammad_Amiruddin_Bin_Zulkifli-1.pdf`
  (index.astro:138, :255). Verified 200 application/pdf over https; 2 links on `/`.
- (resolved) Work slugs: user chose to KEEP the current WP 6 (no new posts, no redirects); crawl
  was already green (no dead links).
- (resolved) Accordion kiosk UI mock built: `src/components/KioskMock.astro` (620x412, #0D0D12) shown for
  slug `ai-kiosk-interface` in the Work accordion panel; other projects keep image/PREVIEW SOON.
  Verified 1440: 620x412, 35 wave bars, "KIOSK · TABLE 04", "CONFIRM ORDER", "RM 15.50"; 390: 310x412, docW 390.
- (resolved) Dead weight in public/: legacy css/gallery.css/js dropped in `cef621e`. Remaining
  dead images `public/assets/images/gallery/g01–g12.svg` were referenced ONLY by the deleted
  `public/assets/js/data/posts.js` (also `cef621e`) — removed this session; build 15 pages PASS.
  `hero-1/2/3.png`, `profile.png`, `wc-1/2/3.jpg` are all still referenced (index.astro, Base.astro).
- (resolved) mobile `.tool[hidden]` fix applied + verified.

## Batch — marquee loop / TextLoop / cap cards (verified this session)
Dev CSS proven fresh first (base.css serves `translateX(-50%)` + `.tloop`). All via CDP on :4321.
- **1 Marquee loop PASS.** Every `.marquee__track` (7 on `/`): computed `gap === padding-right`,
  seam delta (item N/2 offset − half track width) = 0.00px. Ratios track/container: hero rows
  2.54 / 6.84 / 2.10 / 4.17, life ticker 2.38, closing 2.97 — all ≥2. Mobile hero 24/24 seam 0.
  Caveat: `.life__track` ratio is 0.71 **until its lazy images load** (then 3.43); it's off-screen
  at first paint, so fine in practice but a pre-load gap exists.
- **2 TextLoop PASS.** 8 `.tloop__item`, exactly one `.is-active` (0 non-single frames over 6s),
  advance every ~2666ms, container width constant at 336px (inline-grid sized to widest phrase).
  `mq--top` usage on `/` = 0; `CREATIVE DEVELOPER` gone from served HTML.
- **3 Cap cards PASS.** 1440: 3 `.cap`, `is-active` count 0 (clears). Forced `:hover` →
  `::before` opacity 1, bg `rgb(255,122,26)` (--orange); `--cap-n` rgba(10,10,10,.62),
  `--cap-d` rgba(10,10,10,.74), `--cap-rule` rgba(10,10,10,.18). `hover:hover` matches; rule is
  inside `@media (hover: hover)`. 390: slider scrollW 913 > clientW 350, exactly 1 `.is-active`
  (idx 0), fill on, docW 390 no overflow.
- **4 Marquee fills PASS.** Hero rows: 1/3 solid white; row2 rgba(255,255,255,.13)≈#FFFFFF21,
  row4 rgba(255,255,255,.10)≈#FFFFFF1A. Work/Gallery band row2 rgba(77,184,255,.22)≈#4DB8FF38.
  `webkitTextStrokeWidth` = 0px everywhere (gallery scanned all elements: no stroke).
- **5 design/ re-export PASS.** desktop.html/mobile.html: `mq--top` 0, `CREATIVE DEVELOPER` 0,
  loop's first phrase present. JrcX9.png re-exported 1172×8192; new `png-desktop/wL9Rl.png` 390×832.
- **Regression:** check 200/200/6-6; crawl 16 ok/0 fail; build 15 pages; no console errors on `/`.
- **Flag:** `Marquee.astro` still carries dead `.mq--top` CSS (variant="top" no longer used anywhere;
  only `variant="closing"` is used, in ClosingCTA.astro:28). Harmless, but can be pruned.

## Batch — resume content alignment (verified this session)
User supplied their resume; rewrote static copy to follow it. Build 15 pages PASS; check 200/200;
crawl 16/16; no console errors. Decisions: Work stays WP-driven (user edits WP later, label
"Built at Light Up 7 · Client: …"); stats confirmed; services copy aligned.
- **About stats:** `03` YEARS IN WORDPRESS · `20+` WEBSITES PUBLISHED · `80K` EMAILS HANDLED · `10+` EVENTS DELIVERED.
- **About writeup:** UTM Software Engineering; Figma/WordPress/AI-assisted; badge-printing + 20k-student e-learning.
- **What I do (3 cards):** UI/UX Design · WordPress & Web Development · AI-Assisted Development.
- **Education & Experience (7 pentry):** 2020 UTM SE → 2022 Orchestra Instructor (SM Sains Raja Tun Azlan Shah,
  Taiping) → 2023 Lumen7 internship (Shah Alam; Theta Edge/Sime Darby/AEON) → 2024 Graduated CGPA 3.80
  (Dean's List ×7, Sembang Kamus FYP) → 2024 Junior Web Dev & Designer, Light Up 7 → 2025 Freelance Chess
  Coach, XChess Academy → NEXT. Cursor photos now from WP Media: `utm.png`, `orchestra.png`,
  `intern.png`, `grad.png`, `lu7.png`, `chess.png`, `next.png` (all 7; no local assets left).
- **Workbench (toolbox.ts):** WordPress→Breakdance/Divi/Elementor (Breakdance leads the WP builder list);
  Frontend→HTML5/CSS3/JavaScript (logos added, replaced Next/React/Tailwind); Backend items PHP & MySQL /
  Node.js & PostgreSQL / cPanel & WHM / Cloudflare.
- **services.ts:** offerings/chips rewritten (Breakdance/Elementor Pro/WHM/Stripe/SendGrid; Figma/Affinity/
  Photoshop/Illustrator; Replit/OpenCode/Node/PostgreSQL).
- **Header:** removed the `<A>` logo mark (wordmark-only) pending a real logo from the user.
- **Hero:** height now tracks the space below the 76px header (clamp 680–1000) and the portrait +
  marquee band are vertically centred (top:50% + translateY(-50%)), so they no longer sit low in a
  fixed 1000px box on laptops. Verified 1366x768 (centre y423) and 1440x900 (centre y489) = centre
  of the visible area below the header. Portrait 480x600 -> 336x420 -> **370x462**; scrim 270px;
  hud--foot anchored bottom:10px. Removed the RAW / REC / exposure HUD text and the signal-bar
  indicator (`.hero__hud--tl/--tr/--bl/--br`); only the "KUALA LUMPUR · 2026" foot line remains.
- **Images:** hero portrait -> `https://wp.amiruan.site/wp-content/uploads/2026/10/amiruan-1.jpg`;
  About profile -> `https://wp.amiruan.site/wp-content/uploads/2026/10/profile.jpg` (both https, 200 image/jpeg;
  hero loads 1000x1261, profile is lazy below the fold).
- **Closing CTA:** the `g`/`p` descenders in "I design," / "I ship." were clipped by
  `.closing__mask { overflow: hidden }` — its `padding-bottom: 0.08em` resolved against the mask's
  16px font, not the 124px display line. Fixed: font-size moved onto the mask + `padding-bottom: 0.12em`
  with `margin-bottom: -0.12em` (spacing stays 0.94em). Verified ~5px descender clearance at 124px.
- NOT changed: Work/Selected Work (WP), hero TextLoop jokes, hero marquee text, `design/`.

## Batch — Work: dynamic types, image fit, case-study meta (this session)
Answers to "why" + fixes. Prod WP now has work_type terms: ai, lu7 ("Light Up 7"), uiux, wordpress.
- **Work filter** was hardcoded `ORDER = ['ai','wordpress','uiux','backend']`, so the new `lu7` never
  appeared. Now derived from the posts' actual types (+ labels from the `work_type` taxonomy via
  `fetchWorkTypes`/`workTypeLabel`). Shows ALL · AI · WordPress · Light Up 7.
- **Case-study meta**: the "UX + AI · 2026 · AI" line came from `metaLine` (role + year + type) — removed.
  The `TYPE` row was hardcoded `'Client work'` — now the post's real types (`AI · Light Up 7`). The
  `STACK` row is removed. Rows now: ROLE · YEAR · TYPE.
- **Carousel**: it reads the ACF gallery field `work_images`, not images placed in the editor. Added a
  fallback to body `<img>`s when `work_images` is empty. `WorkCard.types` added; `data-types` on cards.
- **Image fit**: `.wcard__vis img` and `.case__img` were `object-fit: cover` (crop) -> `contain`.
- **Work card hover**: dark tile behind the card (like the "What I do" cards) via `::before` with a small
  negative inset (no layout shift) + content `scale(0.98)`.
- Verified with a prod-pointed build (14 pages; 5 works): filters/labels correct; the /work card
  category chip now shows ALL of a post's types (e.g. `AI · Light Up 7`, `Light Up 7 · WordPress`);
  myeventqr shows 6 carousel images, no `case__meta`/`STACK`/`Client work`, both `object-fit: contain`,
  hover rule emitted. NOT deployed (user chose to hold).

- **Filter bugfix (post-deploy):** renaming the card attr `data-type` -> `data-types` left the filter JS
  querying `[data-type]`, so it collected 0 cards and every click was a no-op on live. Now queries
  `[data-types]`. (Lesson: the filter JS selector and the card attribute must move together.)

## Batch — services tweaks (this session)
- UI/UX offering: `Accessibility (WCAG AA)` -> `UX laws` (Fitts/Hick/Jakob/Miller).
- AI offering `Full-stack apps` desc -> 'From database to interface — I build and ship the whole
  thing, not just a front-end mockup.'
- **Service "Selected work" bugfix:** `services/[slug].astro` filtered by `w.type === service.workType`
  (first term only), so WordPress (works tagged `['lu7','wordpress']`) showed none. Now uses
  `w.types.includes(service.workType)`. Prod build: wordpress 3 works, ai 2, uiux 0 (no post tagged
  `uiux` yet — user can tag one in WP).
- EXPLORE link stays pointing at the service detail page (user's call).

## Batch — footer (this session)
- Removed the bottom `SYSTEM OPERATIONAL / ◷ LOCAL … MYT / ◎ AVAILABLE FOR HIRE` bar (and its
  clock script). `AVAILABLE FOR HIRE` now sits inline with the copyright line; copy changed
  `Built with precision.` -> `Built with care.`

## Batch — gallery lightbox + work thumbnails (Pen.dev, verified+committed this session)
Pen.dev's work was left uncommitted in the tree; reviewed, verified, committed here.
- `wordpress.ts`: `imagesFromHtml()` + `imageKey()` (strips WP `-WxH` size suffixes / query) +
  `collectMedia()` = union of the ACF gallery field and body `<img>`s (ACF first, deduped, http->https).
  `mapPost` now uses it, so editor-added gallery photos are no longer dropped.
- `gallery.astro`: card image is a zoom-in button with an `NN PHOTOS` badge; a lightbox steps through
  all of a post's photos (prev/next, counter, Esc/arrows, click-outside, focus restore).
- `work/[slug].astro`: thumbnail strip under the case-study stage (shown when >1 image); thumbs jump
  and track the active slide.
- Verified prod build (14 pages): gallery `data-media` = 3 entries + badge + lightbox markup;
  `myeventqr` = 6 `case__img` + 6 thumbs.
- **Life lately (home):** now uses one featured image per gallery post (prod has 23 posts -> 23
  unique, duplicated x2 for the seamless marquee = 46 `<img>`), falling back to the four local
  photos only if the gallery fetch is empty.

## Batch — process panel removed (this session)
- Removed the "HOW IT USUALLY GOES" process card from the homepage ("What I do" now ends after
  the 3 capability cards). Dropped the `process` data array, `.proc*` CSS and its responsive rules.

## Commits (branch v6-redesign)
- `d838136` feat(v6): closing band shared gradient, gallery + case study on V6, services/contact/404 routes
  (batch from design agent + this session's harness; all 6 untracked paths staged).
- `chore(harness): ignore harness/logs runtime output` — .gitignore `harness/logs/*` + `!harness/logs/.gitkeep`;
  untracked committed build.log/check.log.
- `3b9ec59` fix(toolbox): hide inactive tool tiles on mobile.
- `cef621e` chore: drop dead legacy assets (public/assets css + js; incl. orphan posts.js).
- `dfcbc85` feat(work): kiosk UI mock in the featured Work accordion panel.
- `30791dc` fix(footer): match design height (gap 40, drop extra mid padding) — footer 321->273, band 1153.
- `c9853e5` docs(harness): state after kiosk mock + footer height + asset cleanup.
- `6a8d12e` chore: drop dead gallery placeholder svgs (g01-g12; orphaned by cef621e) + contact-email decision.
- `87742ad` feat(home): wire DOWNLOAD RESUME to the real PDF (index.astro:138, :255).

## Batch — V7: MyEventQR check-in mock + subtle motion (this session, 2026-11-20)
- Session renamed `redesign v7 - 2026-11-20`.
- New `src/components/CheckinMock.astro`: vanilla port of the public-demo animation (no React dep).
  idle → scanning (scan-line over decorative seeded-SVG QR, 760ms) → printing (badge ejects from
  printer slot via overflow-hidden clip + overshoot keyframe, 1300ms) → done. Invalid QR stops before
  printing with a red stamp; repeat check-ins don't double-count; timers cleared on reset; delays
  shorten under reduced-motion; status via role="status"; lime accent kept local (`--ck-lime`) so the
  site token discipline is untouched.
- Mounted in the home Selected Work accordion for slugs
  `automated-printing/myeventqr/event-checkin/badge-printing` (index.astro:5, :227-232), same 620px
  panel column as KioskMock.astro:106.
- Subtle site-wide motion: `.cap` hover lift (-4px), `.tool` hover lift (-2px), `.acc__cta`/`.work__all`
  hover colours, `::selection` accent tint (base.css). All hover-only, no layout shift; global
  reduced-motion kill-switch in base.css covers the new keyframes.
- Build PASS (14 pages; live-WP pointed).
- **V7 layout fix:** accordion visual/info columns `620px 1fr` → `minmax(0,1fr) 280px` (index.astro:605);
  CheckinMock widened (250px rail, 188px phone, 196px desk, QR 134px, window 172px; stacks ≤680px).
  Verified in `dist/index.html`: mock + script render for slug `myeventqr`. NOT browser-checked yet —
  user to refresh dev server. No push/deploy.
- **V7 mock refinements:** phone casing light (`#ecece8`) for contrast on dark bg; participants renamed to
  DEMO Amiruddin / Husna / Demogorgon; all NOT-VALID copy, stamp and the invalid-QR button removed;
  printed badge now carries its own 75px QR (same pattern, 3px/module exact). Build 14 PASS.
- **V7 FEN mock:** new `src/components/FenMock.astro` — micro-lesson sim for the FEN project
  (`brand-website-redesign` slug, index.astro:5/227): play sample lesson (2s progress) → 4-option
  quick check (wrong answers shake + retry, score 100 first-try / 80 after retry) → XP ring fills to
  50 XP + completion certificate slides in, retake resets. Verified in `dist/index.html`
  (quiz copy + 34 fen__ refs present). No browser check yet; no push/deploy.
- **V7 FEN rebrand (BM):** `FenMock.astro` rewritten — quiz is now financial (peraturan 50/30/20) and all
  copy in Bahasa Melayu. Colours sampled from the live product (logo favicon + FEN Proaktif 2.0 OG
  image): deep navy `#0a1f44` card, lime `#b5d334` primary, gold `#ffc72c` play-done state, navy seal
  with lime monogram + lime top-edge on the certificate. Build 14 PASS.
- **V7 cert redesign:** `fen__cert` now a proper certificate — org line, navy title, gold divider rule,
  20px recipient name, "telah menyempurnakan" course line, rosette seal (navy medallion + gold ribbon
  tails, `z-index:0` stacking fix) beside an italic signature line, faint FL watermark, gold inner
  frame; wrap reserve 320px.
- **V7 FEN playback clock:** lesson card shows a live `0:00 / 4:12` readout (rAF-driven, 04:12 compressed
  into the 2s simulation, resets on retake). Build 14 PASS.
- **V7 FEN video frame:** lesson card is now a 16:9 player — navy glow thumbnail, centered lime
  play button, title (ellipsis-guarded) bottom-left, timestamp badge bottom-right, progress pinned to the
  bottom edge. Verified visually at desktop 1440. No push/deploy.
- **V7 size match:** FEN compacted (250px video, denser quiz/ring/cert/status, shorter BM question) —
  measured exactly 440px = check-in height. Build 14 PASS.
- **V7 Dutaguru real data:** mock now mirrors dutaguru.my — real URL in the bar, theme chips
  (3–4 NOV 2026 · PICC PUTRAJAYA · 4000+ PESERTA), true stats (4000+/20+/40+), real session types
  (Ucaptama, Pustaka Manusia, Bengkel, Pameran), 2-day program matching the real 3–4 Nov dates, and a
  link to the genuine registration app (app.dutaguru.my/ns-rsvp). Seat meter stays demo fiction.
- **V7 Dutaguru live embed:** fake scrolling page replaced with a real `<iframe src="https://dutaguru.my/">`
  (framing allowed — no X-Frame-Options/CSP; user-scrollable; HUD tabs/booking retained below).
- **V7 build bug found+fixed:** a stray extra `</div>` (leftover from the iframe swap) unbalanced
  DutaguruMock's template — Astro silently dropped the component's entire scoped `<style>` (HTML/JS
  still rendered). Diagnosed by bisecting to a trivial rule; fixed by removing the stray tag. Build
  14 PASS, `dg__` rules confirmed back in the bundle.
- Dev server went stale during the fix cycle (serving probe copy) — user to `restart` + refresh.
- **V7 tag bugfix (post-deploy):** the Selected Work header tag only read the post's FIRST type and
  defaulted everything else to "AI" — Dutaguru showed AI despite being WordPress. Now renders all
  real types via `workTypeLabel` (index.astro:6,14,225), matching the case-study TYPE row:
  MyEventQR "AI · Light Up 7", FEN "AI · Light Up 7", Dutaguru "Light Up 7 · WordPress".
- **V7 featured edit (this session):** homepage now uses an explicit `FEATURED_SLUGS` order
  (myeventqr, brand-website-redesign, couple-goals) with backfill — Dutaguru out, Couple Goals in,
  immune to publish-order reshuffles. Verified couple-goals post exists in WP (type flutter).
- **V7 Couple Goals mock:** new `src/components/CoupleGoalsMock.astro` — cream card in the app's
  palette, phone with 5 working tabs (rail + in-phone tab bar drive the same screens), tappable
  Home chores with live done-count, animated Money bars, SVG rings, invite code + goal bars.
  Copy/figures from the shipped product (Selamat pagi, RM2,615.50, 1,346 kcal, CG-7K2Q).
  Build 15 PASS (new case-study page included), divs balanced 16/16. NOT browser-verified —
  dev server was down at check time.
- **DEPLOYED 2026-11-26 (user-approved):** committed `8148ce8` (featured reorder to MyEventQR/FEN/
  Couple Goals + CoupleGoalsMock + mount + STATE) and pushed `v6-redesign:master`
  (`53f744d..8148ce8`, fast-forward). Verified live-bound content on localhost first (mock renders,
  all 5 tabs + chores interactive). No push of unrelated untracked files.
  No push/deploy.
- **V7 Dutaguru stripped:** per user request the whole HUD (day tabs, agenda, Daftar, seat meter,
  status, real-site link) is removed — panel is now just browser chrome + the live dutaguru.my
  iframe (340px view, no component JS left). Div balance verified 3/3. Build 14 PASS, confirmed
  rendering the real hero (PDG/KPM/PETRONAS) with its own scrollbar.
- **DEPLOYED 2026-11-20 (user-approved):** committed `9ce0b92` (6 files: 3 new mocks + index.astro,
  base.css, STATE.md; left pre-existing untracked README-security.md/reports/ alone) and pushed
  `v6-redesign:master` (`d657d5d..9ce0b92`, fast-forward). Cloudflare Pages rebuilds amiruan.site
  from master. Note: branch still named `v6-redesign` though the session is v7 — rename only if wanted.
- **V7 mobile verified (browser, 390px):** both mocks stack cleanly, no overflow — check-in phone
  (casing/island/homebar/crisp QR) wraps above printer (lid/LED/slot all visible), FEN quiz + XP ring
  full-width, cert reveals in place. Accordion one-open-at-a-time confirmed. No push/deploy.

- V8 UI/UX proof (2026-12-07): user added flexi-parking-app tagged uiux in live WP. Build 16 pages PASS (was 15); /work/flexi-parking-app/ exists, UI/UX service now shows Selected work, work index lists it with UI/UX filter.
- V8 P2 (2026-12-07): bench__also footnote under Workbench (Flutter · Supabase · Vue.js · Python · Git) + CSS. Build 16 pages PASS, verified in dist.
- V8 leftovers (2026-12-07): hero kicker FULL-STACK WEB DEVELOPER above I BUILD + CSS; gallery SEO demoted WordCamp (studio sessions, trips, WordCamp KL…). Build 16 pages PASS, verified in dist.
- **PRIVACY BLACKOUT 2026-12-09 (user-approved, NOT pushed):** hidden for active recruitment — email everywhere (ClosingCTA prop+marquee, contact rows, footer), IG + LinkedIn (contact, footer, JSON-LD sameAs), both DOWNLOAD RESUME buttons, reply-time lines, LET'S TALK chip→Open to work, bench PDF reference, JSON-LD name→Amiruan. Contact page neutralized (GitHub row only + private notice). Kept: GitHub links, portraits/gallery photos, KL location, AVAILABLE/OPEN TO WORK status. Build 16 pages PASS, dist verified clean (only residue: WP-authored `amiruan12.workers.dev` demo URLs on 2 case pages).
- **DEPLOYED 2026-12-07 (user-approved):** committed `40c478d` (9 files, V8 only; left pre-existing untracked README-security.md/public/resume/reports/ alone) and pushed `v6-redesign:master` (`4f6c55f..40c478d`, fast-forward). Cloudflare Pages rebuilds amiruan.site from master.
## Next
- V8 (2026-12-07): session renamed Portfolio V8. Direction locked: Full Stack Web Developer headline, outcome stats, Full Stack first. Full copy deck proposed, implementation on hold per user (proposal only) EXCEPT workbench — done.
- V8 workbench (`src/data/toolbox.ts`): reordered Frontend → Backend → CMS & WordPress → AI → UI/UX; tools now React/TypeScript/JavaScript, Node.js/Laravel/PostgreSQL, Breakdance/Divi/Elementor, OpenCode/Replit/Antigravity, Figma/Affinity/Photoshop. WP stays top proof (v90) but no longer leads. Build 15 pages PASS.
- V8 full deck IMPLEMENTED (2026-12-07, user-approved): index hero/ticker/stats/about/capabilities/path/life-ticker, Base SEO + jobTitle, services reorder (Full-Stack 01 / WP Enterprise 02 / UIUX 03, slugs stable), work index desc + marquee. Build 15 pages PASS, dist verified (Full Stack title, 4 outcome stats, Full-Stack card, WP Enterprise escaped, EVENT OPS).
- V8 radar reshape (2026-12-07, user graph): BACKEND 62 (lowest) / FRONTEND 70 (2nd lowest) / AI 82 = UIUX 82 / WORDPRESS 90 (near-full per user). Build 15 pages PASS.
- ALL previously-open "do NOT guess" decisions are now resolved (contact email, socials incl. GitHub,
  Ask AI / UX Pathfinder, resume, work slugs). No open items remain.
- PHASE3 §5 closing/footer heights now match. About (WFacts/Process) + Toolbox (3x5) already built by design agent.
- Nothing else verified outstanding from Job 1. No push/deploy.
