# Viral Visionary Agent

AI agent that architects viral-ready short-form video scripts, shot plans, and growth tactics with a single brief.

## 🚀 Tech Stack

- [Next.js 14 (App Router)](https://nextjs.org/)
- React 18 + TypeScript
- Heroicons for micro-illustrations

## 🧠 What It Does

Paste a concept, choose the platform, tone, and CTA target. The agent responds with:

- Hook line and narrative arc tuned to the selected platform
- Timestamped beat sheet with dialogue, camera moves, B-roll notes, and energy cues
- Storyboard cells plus transition guidance
- CTA copy, soundtrack direction, hashtag pack, retention gambits, and boost tactics

All outputs are deterministic per brief (same prompt → same blueprint) so you can iterate with confidence.

## 🛠️ Getting Started

```bash
npm install
npm run dev
# app on http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

## 📂 Key Files

- `app/page.tsx` – Marketing shell + agent workspace entry point
- `components/AgentWorkbench.tsx` – Client form, API wiring, and state handling
- `components/BlueprintView.tsx` – Renders blueprint output into rich panels
- `lib/viral-agent.ts` – Deterministic content engine powering scripts and strategy
- `app/api/generate/route.ts` – Serverless endpoint exposing the agent for external calls

## 🔄 Deployment

Deploy to Vercel with the configured project name:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-abaab5f9
```

Live production URL: https://agentic-abaab5f9.vercel.app

## 📜 License

Released under the MIT license. See `package.json` for details.
