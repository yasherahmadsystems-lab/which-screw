# Frameforge · Final build plan

Frameforge is a fictional gaming PC studio. Its single-page Rig Lab helps a player choose a build, inspect the hardware behind the recommendation, and save it on their device. The sample is a showcase with three curated configurations. The planned implementation branch is `frameforge-rig-lab`.

## Start or resume in a fresh chat

**Deadline path · Frameforge build.** Run the remaining work continuously. Ship the smallest complete journey first: choose a rig, inspect a part, save it, share a link that reopens from Supabase, and ask which rig fits a play style. Work on frontend, artwork and Edge Functions concurrently. Commit and push the first running frontend, backend integration and verified release. Prioritize a live URL and smoke tests over secondary visual variants. The numbered steps below describe the full design and can be finished incrementally.

**Confirmed targets.** Local checkout `D:\SUPABASE`. Connected GitHub account `yasherahmadsystems-lab`, current remote `which-screw` (empty at selection). Supabase project `frameforge` in BrainBox Assessment, ref `gqipghgyhpwljobwmovt`, provisioned at $0/month. Use the GitHub account's noreply author for project commits.

1. Open this local checkout in Codex. On Windows use **New chat** (`Ctrl+N`) and select the same project, or use `/new` when it appears in the composer. This starts a blank chat. The files and Git history carry the handoff. `/compact` summarizes the current chat if you prefer to keep working there. [Desktop commands](https://learn.chatgpt.com/docs/reference/commands) · [Slash commands](https://learn.chatgpt.com/docs/reference/slash-commands)
2. Send **Frameforge next** as an ordinary message. The project instruction in `AGENTS.md` points to this plan. The full prompt also works in a client without project shortcuts.

   > Read plans/frameforge/plan.md in this checkout. Reconcile the checkpoint table with Git history and the working tree. Implement only the earliest unfinished step, use its listed skills, run its checks, record the evidence and commit it. Report the hash, the result and the next step, then stop for my check-in.

3. After the check-in, use **Frameforge next** again, here or in a new chat. The final checkpoint hands off to release verification. Once the release is verified, the completion message closes the workflow.

### Checkpoints

Update the status and evidence cells as work progresses. Each completed row belongs in its own step's commit. Record the actual commands and results, visible outcomes or outstanding dependencies. Look up the hash in Git after committing.

| Step | Deliverable | Status | Evidence |
|---|---|---|---|
| 1 | Version the plan and handoff | Ready to commit | Plan and project instruction prepared. Git author setup pending at planning time. |
| 2 | Runnable frontend foundation | Pending | — |
| 3 | First finished rig and hero | Pending | — |
| 4 | Switch among three builds | Pending | — |
| 5 | Inspect components and airflow | Pending | — |
| 6 | Name, save and reopen rigs | Pending | — |
| 7 | Verify the release candidate | Pending | — |

**Before starting a step.** Read `git status --short --branch`. When a first commit exists, read `git log --oneline --decorate -12` and inspect the relevant commit or diff. If the chat ended partway through a step, keep its valid work and finish its missing checks. If a checked row lacks the matching commit, finish that checkpoint first. If the commit exists but the row is stale, inspect the actual change and checks before reconciling the row. Start step 2 from the step 1 baseline and reuse the same implementation branch across chats.

**During a step.** Open the named skills' `SKILL.md` files and use the instructions that apply to the work. Apply additional relevant skills when the implementation actually needs them. At the start, tell the user which step and skills are active. During longer work, check in when there is a design decision, a visible milestone, or a failed check that changes the approach. At visual milestones, show the actual result on a phone-width and desktop viewport so the user can judge it.

**At the commit boundary.** Run the step checks, inspect the changed files, update its row with evidence, stage the intended paths, and review `git diff --cached --check` and `git diff --cached --stat`. Commit using the subject below. Verify `git log -1 --oneline` and `git status --short --branch`. Report any unrelated edits separately. If a check or commit fails, keep the step open and explain the specific blocker. Do not carry a failed commit forward as completed work.

**GitHub cadence.** Work and test in the local folder and commit every verified step. Push the implementation branch after the first finished UI (3), component inspection (5), and the release candidate (7), or earlier for a machine handoff. Confirm the Frameforge repository and branch once because the initial remote points to `which-screw`. Set the upstream on the first ordinary push. Verify the destination branch tip against the local commit before reporting it as pushed. If a push is blocked, retain the local commits, report the last verified remote tip and resume the sync when the issue clears. GitHub sync and Vercel production promotion are separate actions.

**Check-in format.** Give the step number, local commit hash and subject, last verified GitHub push, checks passed or outstanding, and what the user can try or inspect. End steps 1–6 with the next step's number and the reusable action **Open a new chat in this project and send “Frameforge next.”**

### Skills and review coverage

- The installed design, motion, accessibility, image-generation and Playwright skills cover the launch work. The current FrontendDev checkout uses Git sparse checkout. If its design checklist is absent on disk, run `git show HEAD:data/banned-patterns.md` and `git show HEAD:references/anti-generic.md` in the installed skill's Git folder. Both documents were verified there. On this Windows machine, UI/UX Pro Max's catalog search ran successfully using the interpreter returned by `uv python find --no-python-downloads`.
- At steps 3–5, compare the actual catalog entry, cutaway and active hotspot side by side at phone and desktop widths. Check the GPU slot, cooler and fan direction, and show a before/after pair for the first profile change. This is a scoped visual review the implementer can perform with the existing tools.
- For the step 7 preview, ECC's optional `browser-qa` checklist covers console errors, responsive screenshots and automated accessibility checks on the deployed build. Use it as a reference alongside the existing Playwright suite. If profiling reveals slow switching or the JavaScript budget is missed, consult the client-rendering and bundle sections of `react-performance`. Neither reference is an installed dependency of the build. [ECC browser QA](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/browser-qa/SKILL.md) · [ECC React performance](https://github.com/affaan-m/ECC/blob/4adeee6732a12d1540f49a4d50a38ce8c97f9a53/skills/react-performance/SKILL.md)

## Product decision

Ship an interactive cutaway using original product stills. The defining moment is switching from **Competitive** to **Cinematic**. The case stays in place, the GPU changes in the same slot, and a short caption explains the shift from high-refresh play to visual detail. Select **Airflow** and a line traces the actual intake and exhaust route through that build.

A rotatable tower adds value when a player needs another angle to answer a question. The three launch configurations can show their meaningful differences from one side. Build the launch around that view. A Blender scene is an optional asset-production method if it makes the four images more consistent. A live 3D viewer, Meshy integration and browser 3D libraries are outside the release scope.

## Page and interaction flow

| Moment | What the player sees and does | What the app does |
|---|---|---|
| Arrival | A three-quarter product portrait, the question **What are you playing tonight?**, and **Tune my rig**. The header links to Rig Lab and Saved rigs. | Serve the hero in the first viewport. The primary link opens the Rig Lab section using a normal page anchor. |
| Choose | Pick **Competitive**, **Cinematic**, or **Play + Stream**. Each option describes the kind of session it suits. | Default to Competitive. A selection updates the image, parts sheet, and one sentence explaining the priority. Visually mark the parts that changed since the previous choice. |
| Inspect | Select **Graphics**, **Cooling**, or **Airflow** from the drawing or the adjacent text controls. | Both inputs select the same detail. Highlight its location, show a short explanation, and keep the selected detail available across profile changes. |
| Save | Enter a name under **Name your rig** and select **Save rig**. | Store one named rig per play style. When that slot is occupied, show the existing name and label the action **Update saved rig**. Saving a different play style keeps the other slots. |
| Return | **Saved rigs** lists saved names and profiles. **Open rig** restores that configuration in the lab. | Reload saved records on return to the same browser and origin. Keep reopening and saving separate so browsing cannot accidentally overwrite a save. |

### Catalog and copy

| Profile | Build direction | Example explanation |
|---|---|---|
| Competitive | High-refresh 1440p target, CPU headroom, balanced graphics tier | “For ranked sessions, this build puts more of the budget toward keeping frames consistent.” |
| Cinematic | Higher graphics tier and video memory, with cooling sized to match | “Turn up lighting and texture detail. The larger graphics card gets more room and cooling in this build.” |
| Play + Stream | Hardware encoding, more system memory, sustained cooling | “The GPU can encode your stream while extra memory gives the game, OBS, and overlays room to run.” |

Before final artwork, lock the CPU, GPU, RAM, storage, and cooler for each preset and check case clearance, socket fit, power and cooling. Record all three builds in one catalog. Treat resolution and workload as design targets. Any published frame-rate figure would need a specified game, settings and measurement source. The first release can explain all three recommendations without FPS numbers.

## Visual and asset direction

| Element | Specification |
|---|---|
| Layout | Desktop opens with a full-width product portrait and left-aligned headline. In the lab, the side view occupies roughly two-thirds of the width and the parts sheet the rest. Mobile places the selector above the image and the matching detail directly below it. |
| Palette | Graphite `#111315` canvas, gunmetal `#262B2E` controls, bone `#F4F0E6` type, copper `#F49365` primary actions, ice blue `#A8D9E8` technical callouts. Use graphite text on filled copper buttons. Show selection with a label or marker as well as color. |
| Type | Self-host Barlow Condensed for headings and large spec values, Instrument Sans for parts, controls and explanatory copy. Set the functional labels in sentence case. |
| Assets | One hero portrait and three aligned side cutaways of the same chassis. Establish one master side view and derive the variants from it. Keep fixed case boundaries, camera, light direction and image ratio. Only the relevant hardware changes. Use the hero composition for the social preview. |
| Art handoff | Supply source artwork, responsive AVIF/WebP exports, intrinsic dimensions, alt text, and normalized component coordinates per cutaway. Review the three images side by side with the parts list. Check fan orientation and confirm each anchor lands on the correct hardware at phone and desktop sizes. |

The image and annotation layer share one aspect-ratio box. Preserve the full cutaway on narrow screens and move long labels below it. If an image fails, the parts sheet and inspection controls still explain the configuration.

## Motion and feedback

| Trigger | Behavior |
|---|---|
| Enter the lab | Use normal page scroll. On wide screens the tower can stay sticky while the first callout appears once. On mobile the entire section stays in document flow. |
| Switch play style | Update the selected control and text immediately. Crossfade aligned artwork for about 220 ms once the next image has decoded. Reserve image and panel space. Rapid changes always settle on the latest selection, and hotspots only display over matching artwork. |
| Inspect a component | Brighten the selected outline. On Airflow, trace the intake-to-exhaust path once and leave the arrows visible. |
| Press a button | Give immediate focus and pressed feedback. A pointer press moves the control about 1 px and settles within 120 ms. |
| Save | After a successful write, display “Night Shift saved to this device” with a **View build** link. Retain the saved item in the list. An empty name produces “Give this rig a name” beside the input. A storage failure preserves the draft and explains that saving on this device is unavailable. |
| Reduced motion | Use direct image and detail changes, static arrows, native scrolling, and immediate feedback. Every task also works by keyboard and touch. |

## Application architecture

**Runtime stack.** React, TypeScript, Vite and CSS serve the Rig Lab. Local storage keeps private drafts. Supabase Postgres stores explicitly shared builds. A Supabase Edge Function exposes sharing, opening a shared rig, and a catalog-grounded OpenAI adviser. The static app can be hosted on Vercel or GitHub Pages.

**Cloud contracts.** The browser posts to `/functions/v1/rig-lab`. A share request supplies a valid preset ID and trimmed name and returns an unguessable snapshot ID. Opening that ID in a fresh browser loads the snapshot without a login. The adviser accepts a short play-style question and returns a catalog preset ID and reason. Validate model output and apply a server-side request budget. If the provider is unavailable, offer the labeled catalog recommendation and keep sharing independent. The client receives only the Supabase project URL and publishable key. Set `OPENAI_API_KEY` in Supabase Edge Function secrets, keep privileged database credentials server-side, and commit placeholder names only.

**Cloud acceptance.** Apply the versioned migration, deploy the function, create and reopen a real snapshot in a fresh context, verify unknown IDs produce an empty/error state, then verify one live adviser answer and a failure fallback. Track live OpenAI verification separately until the secret is configured.

| Proposed location | Responsibility |
|---|---|
| `index.html`, `src/main.tsx`, `src/App.tsx` | Document metadata, application entry, page landmarks, section links, and the interaction between the lab and saved list. |
| `src/features/rigs/catalog.ts` | Types, three stable preset IDs, catalog revision, ordered spec rows, image references, annotation positions, airflow paths, and the copy for each detail. |
| `src/features/rigs/RigLab.tsx`, `RigFigure.tsx` | Selection controls, specs and the one current inspection state. The figure displays catalog data and sends selection events back to the lab. |
| `src/features/saves/SavedRigs.tsx`, `savedRigsStorage.ts` | Naming form, saved list, open and update actions, validation, and all reads and writes to browser storage. |
| `src/components/`, `src/styles/` | Shared status message, global tokens, focus rules, type, and reduced-motion rules. Keep feature-specific styles beside their components. |
| `public/images/rigs/`, `public/fonts/` | Optimized build imagery and font subsets. Keep editable high-resolution originals out of the deployed asset directory. |
| `tests/e2e/`, `playwright.config.ts` | Browser checks for the full player journey and failure cases. |

**Data flow.** The active preset ID selects a catalog entry. The figure, parts list, rationale and naming form all read from that entry. Keep the selected inspection topic and the unsaved name in React state. Opening a saved build restores its preset and name together. The storage adapter returns success or failure before the UI announces the outcome.

**Persistence.** Use a versioned record with the preset ID, catalog revision, trimmed display name, and save timestamp. Key each preset separately so updates to different builds do not collide. Validate records on read, accept names from 1 to 40 characters after trimming, and render names as text. For an unsupported revision, preserve the record and tell the visitor that its configuration has changed before offering the current preset. A malformed record must not prevent the other slots from loading. Re-read affected slots on cross-tab storage events. The latest successful save to the same slot wins. Browser storage is scoped to the origin and can be unavailable under browser privacy settings. [MDN storage behavior](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)

## Quality and delivery

- **Accessibility.** Use native radios for the three presets, named buttons for inspection, a visible name-field label, and programmatically associated errors. Maintain a visible focus ring, 44 px touch targets, and readable contrast. Announce each save outcome once through a persistent status region. Keyboard users can reach the same part details from the text controls. [W3C status messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)
- **Image loading.** Serve responsive sizes, reserve dimensions, and prioritize the hero. If React inserts the hero after startup, include a matching responsive preload in the HTML. Load the first cutaway as the lab approaches the viewport and prioritize a newly selected preset on demand. [Optimizing LCP](https://web.dev/articles/optimize-lcp)
- **Performance targets.** Aim for a first mobile hero transfer under 300 KB and initial compressed JavaScript under 150 KB. Measure on the deployed preview with a cold cache. Target LCP at or below 2.5 s and CLS at or below 0.1. Exercise input responsiveness during image decoding. The field INP target is 200 ms at the 75th percentile once enough real visits exist. [Core Web Vitals](https://web.dev/articles/vitals)
- **Discovery and sharing.** Give the page a descriptive title, **Frameforge Rig Lab | Gaming PC Builds by Play Style**, a concise description, one main heading, and a social preview. Set the canonical URL to the chosen production origin and keep preview deployments out of search results.
- **Release path.** Commit the lockfile, pin the Node runtime compatible with the selected Vite release, and run a clean install, lint, type-check, build, and browser smoke tests. Build with `npm run build` and serve `dist/` from Vercel. Verify the preview before promoting the same revision to production. Keep the previous known-good deployment available for rollback. [Vite static deployment](https://vite.dev/guide/static-deploy.html) · [Vercel Vite guide](https://vercel.com/docs/frameworks/frontend/vite)

## Implementation steps

### Step 1 · Version the plan and handoff

**Skills.** Use `structured-autonomy-plan` to check the scope and commit sequence. The approved architecture and the seven steps below supply the planning context for subsequent chats.

- Inspect the checkout, its branch and its remotes. At planning time `D:\SUPABASE` had an unborn `main`, no configured Git author available, and an `origin` pointing to `yasherahmadsystems-lab/which-screw`. Recheck those facts when starting.
- Run `git var GIT_AUTHOR_IDENT` and `git var GIT_COMMITTER_IDENT`. If either fails, ask for the user's preferred commit name and email and configure them for this repository with their direction. Keep the prepared files available while waiting.
- On the initial `main`, stage only `AGENTS.md` and this plan, including the step 1 progress row. This gives the implementation branch a real baseline. If the repository has since acquired history, preserve it and use its current appropriate base.
- Verify the handoff path resolves, the seven rows have corresponding steps, and all later steps still have their actual status. A local docs commit can proceed independently of remote publishing.

**Commit:** `docs: add Frameforge build plan`

### Step 2 · Scaffold the frontend

**Skills.** Use `frontend-dev` for the project structure and the baseline that supports responsive layout and page metadata.

- Create or resume `frameforge-rig-lab` from the committed baseline. Scaffold React, TypeScript strict mode, Vite, CSS Modules, and ESLint in the existing checkout. Keep the existing plan and handoff instructions. Use npm, commit the lockfile, and pin a Node version supported by the selected Vite version.
- Define `dev`, `lint`, `typecheck`, `build`, and `preview` scripts. Add the application entry, a minimal semantic page shell, and ignore rules for dependencies, build output and local test artifacts. The repository remains the source for the planned Vercel deployment.
- Verify a clean install with `npm ci`, then run lint, strict type-check and a production build. Open the built page via the local preview server and check for failed application requests and startup errors.

**Commit:** `chore: scaffold React and TypeScript app`

### Step 3 · Finish one rig at desktop and phone widths

**Skills.** Use `frontend-dev` for composition and metadata, `ui-ux-pro-max` for hierarchy and responsive controls, `frontend-a11y` for landmarks, focus and contrast, and `imagegen` for the original hero and master cutaway.

- Lock the representative parts and compatibility assumptions for all three presets before generating images. Use manufacturer documentation for real components. Record stable preset IDs and the hardware decisions in `src/features/rigs/catalog.ts`. Render Competitive first. The other profiles become selectable in step 4.
- Produce the hero and the Competitive side view of the same original chassis. Compose the portrait around a clear mobile crop. For the master cutaway, keep the entire case in frame, the GPU legible and the front intake and rear exhaust visible. Export responsive AVIF/WebP files and preserve an editable or reusable source image for step 4.
- Build the hero, **Tune my rig** anchor, section heading, cutaway and parts sheet. Apply the agreed palette, fonts, spacing and contrast. Reserve image dimensions, expose real text labels, and include only controls with working destinations at this stage.
- Run lint, type-check and build. At 375 and 1440 px, inspect screenshots for framing, legibility, alignment and horizontal overflow. Tab to the primary link and follow it. Show both views at this check-in so the user can review the case design before producing the variants.

**Commit:** `feat: build hero and first rig layout`

### Step 4 · Make three play styles selectable

**Skills.** Use `imagegen` to edit the master cutaway, `frontend-dev` and `ui-ux-pro-max` for layout continuity, `frontend-a11y` for the chooser, and `web-animation-design` for image and spec transitions.

- Derive Cinematic and Play + Stream from the Competitive side view. Preserve the camera, chassis silhouette and scale. Verify pictured graphics, memory and cooling changes against the catalog. Keep image dimensions, alt text, anchors and changed spec rows alongside each preset.
- Implement the chooser as a labeled radio group. Keep one active preset ID in React. Read all parts, copy and artwork from it. Mark the rows that changed compared with the previous selection using both text and a visual treatment.
- Crossfade after decoding the selected asset. Reserve space, handle image failure, and ensure an older image request cannot overwrite the latest selection. Preserve ordinary keyboard behavior and honor reduced motion.
- Run the baseline checks. Exercise all three choices with mouse, arrow keys and touch. Rapidly change presets on a throttled connection. Compare two same-size captures to confirm the chassis stays registered, the GPU change is visible, and the final text and image agree.

**Commit:** `feat: switch between three rig profiles`

### Step 5 · Make the cutaway inspectable

**Skills.** Use `ui-ux-pro-max` and `frontend-dev` for callout placement, `frontend-a11y` for equivalent controls and focus, and `web-animation-design` for the airflow trace, scroll reveal, and press feedback. Use `e2e-testing` for repeatable browser checks of selection and rapid switching.

- Add Graphics, Cooling and Airflow as named hotspot buttons and adjacent text controls. Each pair selects the same inspection state. Register the hotspots against the displayed cutaway's image box. Keep the topic selected when the play style changes.
- Draw each airflow route through the corresponding intake and exhaust, trace it once on selection, and leave the direction arrows visible. Use the desktop sticky scene only where it fits. Use a stacked, naturally scrolling layout on phones.
- Add the one-time scroll reveal and the short button press. Reduced motion shows final states immediately. If artwork fails to load, the text controls and part descriptions still work.
- Check all nine preset/topic combinations, keyboard focus order, touch target size, and reduced-motion output. Verify hotspots at 375 and 1440 px, and during rapid preset changes. Automate the regression-prone paths with Playwright and run the baseline checks.

**Commit:** `feat: add component inspection and airflow`

### Step 6 · Save, update and reopen named rigs

**Skills.** Use `frontend-a11y` for form and status behavior, `ui-ux-pro-max` for the saved list and error states, `web-animation-design` for confirmation feedback, and `e2e-testing` for persistence and recovery.

- Implement the versioned storage adapter and one slot per preset. Keep the current draft in memory. Validate records on read, isolate malformed slots, preserve unsupported revisions, and handle denied or full storage. Refresh the affected list item after a cross-tab save while preserving in-progress input.
- Build **Name your rig**, the saved list, **Open rig**, and **Update saved rig**. Trim input and enforce 1–40 characters. Explain errors beside the field. Opening a save restores its name and preset without writing. Keep the saved state visible after a toast disappears.
- Confirm success once, after the write succeeds. Provide **View build** on the confirmation. For a failed write, retain the draft, expose an actionable status, and allow retry.
- Run baseline and browser checks. Save “Night Shift,” refresh, open it, rename it, and confirm another preset's save survives. Cover whitespace-only input, the length boundary, blocked writes, broken stored data, an unsupported catalog revision and a same-origin second tab. Inspect at least one successful and one failed save at phone width.

**Commit:** `feat: save and reopen named rigs`

### Step 7 · Verify the release candidate

**Skills.** Use `e2e-testing` for the production-build test suite, `frontend-a11y` for keyboard and assistive-technology review, `frontend-dev` and `ui-ux-pro-max` for page metadata and screenshot critique, and `web-animation-design` for reduced motion and interaction responsiveness.

- Finish the Playwright config and end-to-end journey on the built site. Use role- or label-based locators and assertions on visible outcomes. Retain traces or failure screenshots. Run the desktop journey and mobile viewport/touch checks, and smoke-test across Chromium, Firefox and WebKit where available. Record actual browser coverage.
- Inspect 375, 768 and 1440 px layouts. Verify page title, description, social image, image sizing, color contrast, reading order and focus. Keyboard-test a complete journey and check announcements with a screen reader. Review the cutaway, save flow and reduced-motion mode in the final UI.
- Run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`, and the Playwright suite against the production bundle. Measure compressed JS and mobile hero bytes against the budgets above. Record the cold-load conditions and measured LCP/CLS. Track field INP only when production data exists.
- Review the complete diff against the baseline. Resolve failing product checks before recording the release candidate. Report actual results and limitations. If publication is waiting on a destination, record the local candidate as verified and hosting as pending.

**Commit:** `test: verify the release flow`

### Release handoff

Use the GitHub branch already established at the sync checkpoints. Confirm the Vercel project before the first deployment if its target is still ambiguous.

Once the target and publication are authorized, deploy the tested revision as a Vercel preview with the Vite preset, `npm run build`, and output directory `dist/`. Verify the social preview, asset loading, section anchors, and save/reload journey on the preview origin. Check production metadata against the actual production URL. Promote the verified revision when authorized, repeat a mobile smoke test on the production origin, and report the URL and deployed commit. If a release check requires a source fix, make a focused follow-up commit and repeat the affected checks. If hosting is pending, the next **Frameforge next** resumes at this handoff.

### 3D asset decision

The launch design needs one hero portrait and three aligned cutaways. Generate those in steps 3 and 4. A Meshy reference becomes worthwhile only if the side views cannot keep the chassis and components aligned after a targeted edit, or a later feature specifically requires inspecting a hidden side. For the alignment case, use an approved hero-based reference for a detailed low-poly model, check that the GPU, cooler and fans can be edited separately, and render the stills from a locked camera. This keeps asset production independent of a browser viewer. The current asset list is complete without a Meshy reference.

**Definition of done.** A first-time visitor can reach the lab, tell why two builds differ, identify the changed component in the cutaway, and reopen their named build after refresh. Repeat that journey at phone width, by keyboard, and with reduced motion. Inspect the hero, all three profile states, the save confirmation, and the storage-failure state before signing off.
