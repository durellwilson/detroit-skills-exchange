import { kv } from '@vercel/kv';
import { NextResponse } from 'next/server';

export const runtime = 'edge';

interface Skill {
  id: string;
  name: string;
  type: 'teach' | 'learn';
  category: string;
  level: string;
  user: string;
  description: string;
  timestamp: number;
}

export async function GET() {
  const skills = await kv.get<Skill[]>('skills') || [];
  return NextResponse.json(skills);
}

export async function POST(req: Request) {
  const skill: Skill = await req.json();
  const skills = await kv.get<Skill[]>('skills') || [];
  
  skills.unshift(skill);
  await kv.set('skills', skills);
  
  return NextResponse.json(skill);
}
