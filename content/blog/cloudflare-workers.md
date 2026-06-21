---
title: Building on Cloudflare Workers
date: 2026-03-10
excerpt: Notes from standing up RedwoodSDK — edge-first React without the usual server baggage.
---

# Building on Cloudflare Workers

RedwoodSDK treats the Worker as the app entry point. Routes live in `src/worker.tsx`, pages are React Server Components, and client islands hydrate where needed.

## What clicked

1. **Vite + Wrangler** — local dev mirrors production via Miniflare
2. **Explicit routing** — no magic file-based conventions; every route is intentional
3. **Client navigation** — RSC RPC for SPA-like transitions

## Desktop UI as client components

The window manager, taskbar, and drag logic are `"use client"` modules. Content (blog posts, project lists) loads on the server and passes down as props.

More posts as windows get wired up.
