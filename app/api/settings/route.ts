import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../../chatgpt-auth';
export const dynamic='force-dynamic';
export async function GET(){const e=env as unknown as Record<string,string>,u=await getChatGPTUser();return Response.json({e2b:!!(e.E2B_API_KEY||process.env.E2B_API_KEY),openai:!!(e.OPENAI_API_KEY||process.env.OPENAI_API_KEY),gemini:!!(e.GEMINI_API_KEY||process.env.GEMINI_API_KEY),signedIn:!!u,displayName:u?.displayName},{headers:{'Cache-Control':'no-store'}});}
