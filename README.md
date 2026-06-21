# Learning Journey OS

A 90s Windows–style learning journey portfolio and blog, built with **RedwoodSDK** on **Cloudflare Workers**.

Visual language adapted from [FolderGameChallenge](https://github.com/gracemorganmaxwell/FolderGameChallenge) (`feat/foldergamebygracie`) — blue motif, retro icons, desktop windows — repurposed as a personal portfolio, not a Windows tutorial.

## Stack

- [RedwoodSDK](https://docs.rwsdk.com/) (React Server Components on Cloudflare)
- Cloudflare Workers + Wrangler
- Tailwind CSS 4
- Markdown blog posts in `content/blog/`

## Prerequisites

- Node.js 20+
- pnpm
- Cloudflare account with Wrangler authenticated (`pnpm wrangler login`)

## Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173).

## Deploy

```bash
pnpm release
```

## Tickets

Work is tracked as GitHub issues **L1–L19** (one feature = one issue = one commit).

Commit format:

```
feat(scope): short summary

Closes #<issue-number>
```

## Icon attribution

Retro desktop icons adapted from [FolderGameChallenge](https://github.com/gracemorganmaxwell/FolderGameChallenge) (`feat/foldergamebygracie`).

## License

MIT
