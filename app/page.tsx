import { AgentWorkbench } from '@/components/AgentWorkbench';

export default function Home() {
  return (
    <main className="app-shell">
      <span className="logo">Viral Visionary Agent</span>
      <h1 className="headline">Engineer scroll-stopping scripts & storyboards in seconds.</h1>
      <p className="body-copy">
        Feed the agent a vivid brief and it forges hooks, shot lists, CTA pathways, and growth tactics tuned to your
        platform. Synthesise high-performing edits before you even open the timeline.
      </p>
      <AgentWorkbench />
    </main>
  );
}
