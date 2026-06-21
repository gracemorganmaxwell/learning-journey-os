#!/usr/bin/env bash
# Creates GitHub labels and issues L1–L20 for learning-journey-os.
# Requires: gh auth login (authenticated as gracemorganmaxwell)

set -euo pipefail

REPO="${1:-gracemorganmaxwell/learning-journey-os}"

gh label create feature --repo "$REPO" --color "1D76DB" --description "New feature" 2>/dev/null || true
gh label create design --repo "$REPO" --color "5319E7" --description "UI/UX and visual design" 2>/dev/null || true
gh label create content --repo "$REPO" --color "0E8A16" --description "Content and copy" 2>/dev/null || true
gh label create infra --repo "$REPO" --color "FBCA04" --description "Infrastructure and deploy" 2>/dev/null || true

create_issue() {
  local ticket="$1"
  local title="$2"
  local labels="$3"
  local body="$4"
  gh issue create --repo "$REPO" --title "${ticket} — ${title}" --label "$labels" --body "$body"
}

create_issue "L1" "RedwoodSDK + Cloudflare scaffold" "feature,infra" "$(cat <<'EOF'
## Scope
- `npx create-rwsdk learning-journey-os`, `wrangler.jsonc`, `vite.config.mts`
- Minimal `worker.tsx` + placeholder page
- `pnpm dev` / `pnpm build`

## Acceptance criteria
- [ ] Dev server at `:5173`
- [ ] `pnpm build` passes

## Commit message
```
feat(scaffold): add RedwoodSDK worker on Cloudflare

Closes #<issue-number>
```
EOF
)"

create_issue "L2" "Repo hygiene & project docs" "infra" "$(cat <<'EOF'
## Scope
- `README.md` (stack, dev, deploy)
- `.env.example`, `.gitignore`, `LICENSE`
- Link to [FolderGameChallenge](https://github.com/gracemorganmaxwell/FolderGameChallenge) as visual inspiration

## Acceptance criteria
- [ ] Fresh clone → `pnpm install && pnpm dev` documented

## Commit message
```
docs: add README and repo setup

Closes #<issue-number>
```
EOF
)"

create_issue "L3" "Blue retro design tokens + fonts" "design,feature" "$(cat <<'EOF'
## Scope
- Tailwind 4 (`@import "tailwindcss"`, `@theme`)
- Global CSS, Google Fonts (Teko, BakBak One, IBM Plex Mono)
- Blue wallpaper gradient tokens (remap from reference purple/violet)

## Acceptance criteria
- [ ] Document loads fonts
- [ ] Utility classes match blue Windows motif

## Commit message
```
feat(design): add blue retro theme and typography

Closes #<issue-number>
```
EOF
)"

create_issue "L4" "Retro icon assets" "design,feature" "$(cat <<'EOF'
## Scope
- Copy needed PNGs from FolderGameChallenge `public/icons/` into `public/icons/`
- Centralize paths in `src/app/lib/icons.ts`
- Attribution note in README

## Acceptance criteria
- [ ] Icons served from `/icons/*`

## Commit message
```
feat(assets): add retro desktop icon set

Closes #<issue-number>
```
EOF
)"

create_issue "L5" "Document shell + security headers" "feature,infra" "$(cat <<'EOF'
## Scope
- `document.tsx` (meta, stylesheet URL, fonts)
- `headers.ts` CSP middleware (pattern from bluerose-migration)

## Acceptance criteria
- [ ] HTML shell + CSP on all routes

## Commit message
```
feat(shell): add document layout and security headers

Closes #<issue-number>
```
EOF
)"

create_issue "L6" "OsWindow component" "design,feature" "$(cat <<'EOF'
## Scope
- Port/adapt `OsWindow` from FolderGameChallenge
- Title bar gradient (blue), icon, min/max/close, active state, z-index prop
- `"use client"`

## Acceptance criteria
- [ ] Demo render with drag handle callback props

## Commit message
```
feat(windows): add OsWindow chrome component

Closes #<issue-number>
```
EOF
)"

create_issue "L7" "DesktopTaskbar component" "design,feature" "$(cat <<'EOF'
## Scope
- Start menu, open-window task buttons, live clock
- Blue active-state styling

## Acceptance criteria
- [ ] Taskbar renders
- [ ] Clicking task button fires callback

## Commit message
```
feat(desktop): add taskbar and start menu

Closes #<issue-number>
```
EOF
)"

create_issue "L8" "Window manager state" "feature" "$(cat <<'EOF'
## Scope
- `useWindowManager` hook: open/close/minimize/maximize, z-stack, drag reposition, desktop bounds
- Types in `desktop-types.ts`

## Acceptance criteria
- [ ] Multiple windows can open, focus, drag, minimize without overlap bugs

## Commit message
```
feat(desktop): add window manager state

Closes #<issue-number>
```
EOF
)"

create_issue "L9" "Desktop shell page" "design,feature" "$(cat <<'EOF'
## Scope
- `/desktop` route, wallpaper, shortcut grid
- Wires taskbar + window manager + empty window slots

## Acceptance criteria
- [ ] Desktop loads with shortcuts
- [ ] Clicking opens blank titled windows

## Commit message
```
feat(desktop): add desktop shell and shortcuts

Closes #<issue-number>
```
EOF
)"

create_issue "L10" "About Me window (Notepad)" "content,feature" "$(cat <<'EOF'
## Scope
- Notepad-styled content panel
- Static copy from `src/app/lib/about.ts`

## Acceptance criteria
- [ ] Opens from Notepad shortcut
- [ ] Readable monospace/body text

## Commit message
```
feat(about): add Notepad about window

Closes #<issue-number>
```
EOF
)"

create_issue "L11" "Projects Explorer window" "content,feature" "$(cat <<'EOF'
## Scope
- Two-pane explorer (tree + grid)
- Data from `src/app/lib/projects.ts` (typed static content)

## Acceptance criteria
- [ ] Folders expand
- [ ] Files show title, blurb, links

## Commit message
```
feat(projects): add file explorer projects window

Closes #<issue-number>
```
EOF
)"

create_issue "L12" "Blog markdown layer" "content,feature" "$(cat <<'EOF'
## Scope
- `content/blog/*.md` with frontmatter
- Server loader `src/app/lib/blog.ts` (title, date, slug, excerpt, body via marked or similar)

## Acceptance criteria
- [ ] At least 1 sample post loads by slug

## Commit message
```
feat(blog): add markdown post loader

Closes #<issue-number>
```
EOF
)"

create_issue "L13" "Blog Browser window" "content,feature" "$(cat <<'EOF'
## Scope
- Post list + reader pane
- Optional faux address bar
- Integrate L12 data

## Acceptance criteria
- [ ] Open Blog shortcut → list posts → select → read

## Commit message
```
feat(blog): add browser-style blog reader window

Closes #<issue-number>
```
EOF
)"

create_issue "L14" "Blog deep links" "feature" "$(cat <<'EOF'
## Scope
- `route("/blog/:slug", ...)` opens desktop with Blog window focused on slug

## Acceptance criteria
- [ ] `/blog/hello-world` opens correct post

## Commit message
```
feat(blog): add shareable blog deep links

Closes #<issue-number>
```
EOF
)"

create_issue "L15" "Resume window" "content,feature" "$(cat <<'EOF'
## Scope
- Briefcase app; sections (Experience, Education, Skills)
- Print CSS

## Acceptance criteria
- [ ] Opens from shortcut
- [ ] Readable + print-friendly

## Commit message
```
feat(resume): add resume document window

Closes #<issue-number>
```
EOF
)"

create_issue "L16" "Learning Log window" "content,feature" "$(cat <<'EOF'
## Scope
- Timeline UI (calendar icon)
- Entries from `src/app/lib/learning-log.ts`

## Acceptance criteria
- [ ] Chronological milestones with dates and tags

## Commit message
```
feat(log): add learning journey timeline window

Closes #<issue-number>
```
EOF
)"

create_issue "L17" "Contact window" "content,feature" "$(cat <<'EOF'
## Scope
- Mail app UI
- `mailto:` link + simple form UI (no backend yet)

## Acceptance criteria
- [ ] User can reach contact info
- [ ] Form validates client-side

## Commit message
```
feat(contact): add mail contact window

Closes #<issue-number>
```
EOF
)"

create_issue "L18" "Boot splash + site metadata" "design,feature" "$(cat <<'EOF'
## Scope
- `/` splash (logo.png, "Enter desktop" CTA)
- `site.ts` SEO constants; favicon; default OG tags

## Acceptance criteria
- [ ] `/` → navigate to `/desktop`
- [ ] Sensible `<title>` / description

## Commit message
```
feat(seo): add splash page and site metadata

Closes #<issue-number>
```
EOF
)"

create_issue "L19" "Cloudflare deploy" "infra" "$(cat <<'EOF'
## Scope
- Final `wrangler.jsonc` name
- `pnpm release`, workers.dev URL in README
- Optional custom domain notes

## Acceptance criteria
- [ ] `pnpm release` deploys
- [ ] Live URL loads desktop

## Commit message
```
chore(deploy): configure Cloudflare Workers release

Closes #<issue-number>
```
EOF
)"

create_issue "L20" "Contact form + D1 (optional)" "feature,infra" "$(cat <<'EOF'
## Scope
- D1 migration, server action for contact submissions
- Pattern from bluerose-migration `actions/forms.ts`

## Acceptance criteria
- [ ] Form persists to D1 locally + remote

## Commit message
```
feat(contact): persist contact form to D1

Closes #<issue-number>
```
EOF
)"

echo "Done. Issues created in $REPO"
