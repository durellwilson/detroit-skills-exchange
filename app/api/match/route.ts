import { openai } from '@ai-sdk/openai';
import { generateObject } from 'ai';
import { z } from 'zod';
import { kv } from '@vercel/kv';

export const runtime = 'edge';

const matchSchema = z.object({
  matches: z.array(z.object({
    teacherId: z.string(),
    learnerId: z.string(),
    skill: z.string(),
    compatibility: z.number(),
    reason: z.string(),
    nextSteps: z.array(z.string()),
  })),
});

export async function POST(req: Request) {
  const { userId } = await req.json();
  const skills = await kv.get<any[]>('skills') || [];
  
  const userSkills = skills.filter(s => s.user === userId);
  const otherSkills = skills.filter(s => s.user !== userId);
  
  const { object } = await generateObject({
    model: openai('gpt-4-turbo'),
    schema: matchSchema,
    prompt: `Find skill exchange matches for Detroit community.

User wants to: ${JSON.stringify(userSkills)}
Available: ${JSON.stringify(otherSkills.slice(0, 20))}

Find complementary matches where:
- Someone teaches what user wants to learn
- Someone learns what user wants to teach
- Skills align in level and interest
- Detroit community benefit

Return top 3 matches with compatibility score (0-100) and actionable next steps.`,
  });
  
  return Response.json(object);
}
