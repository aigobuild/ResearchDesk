import { and,desc,eq } from 'drizzle-orm';
import { getDb } from '../../../../../db';
import { revisions } from '../../../../../db/schema';
import { fail,owner,result } from '../../../../../lib/http';
import { ownedRecord } from '../../../../../lib/records';
export const dynamic='force-dynamic';
export async function GET(_req:Request,ctx:{params:Promise<{id:string}>}){try{const uid=await owner(),id=(await ctx.params).id;await ownedRecord(id,uid);const list=await getDb().select().from(revisions).where(and(eq(revisions.recordId,id),eq(revisions.ownerId,uid))).orderBy(desc(revisions.version)).limit(30);return result({revisions:list.map(r=>({...r,data:JSON.parse(r.body),body:undefined,ownerId:undefined}))});}catch(e){return fail(e);}}
