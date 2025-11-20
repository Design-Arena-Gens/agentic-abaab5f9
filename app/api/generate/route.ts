import { NextResponse } from 'next/server';
import { buildViralBlueprint, type AgentInput, type Platform } from '@/lib/viral-agent';

const allowedDurations = new Set<AgentInput['duration']>([30, 45, 60, 90]);

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<AgentInput>;

    if (!payload?.topic || !payload.platform || !payload.tone || !payload.audience || !payload.objective) {
      return NextResponse.json({
        error: 'Missing required fields. Provide topic, platform, tone, audience, and objective.'
      }, { status: 400 });
    }

    if (!allowedDurations.has(payload.duration as AgentInput['duration'])) {
      return NextResponse.json({
        error: 'Unsupported duration. Use 30, 45, 60, or 90 seconds.'
      }, { status: 400 });
    }

    const result = buildViralBlueprint(payload as AgentInput);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Generate blueprint failed', error);
    return NextResponse.json({ error: 'Failed to generate blueprint' }, { status: 500 });
  }
}
