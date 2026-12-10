import { and,desc,eq,isNull,isNotNull } from 'drizzle-orm';
import { getDb } from '../../../db';
import { records,revisions } from '../../../db/schema';
import { kindSchema,validateData } from '../../../lib/contracts';
import { fail,HttpError,jsonBody,owner,result } from '../../../lib/http';
import { publicRecord } from '../../../lib/records';
export const dynamic='force-dynamic';
export async function GET(req:Request){try{const uid=await owner(),q=new URL(req.url).searchParams,kind=kindSchema.parse(q.get('kind'));const list=await getDb().select().from(records).where(and(eq(records.ownerId,uid),eq(records.kind,kind),q.get('archived')==='true'?isNotNull(records.archivedAt):isNull(records.archivedAt))).orderBy(desc(records.updatedAt)).limit(200);return result({records:list.map(publicRecord)});}catch(e){return fail(e);}}
export async function POST(req:Request){try{const uid=await owner(),b=await jsonBody(req),kind=kindSchema.parse(b.kind),data=validateData(kind,b.data);if(typeof b.name!=='string'||!b.name.trim()||b.name.length>120)throw new HttpError(400,'Give the project a name of 1–120 characters.');const now=new Date().toISOString(),r={id:crypto.randomUUID(),ownerId:uid,kind,name:b.name.trim(),body:JSON.stringify(data),version:1,createdAt:now,updatedAt:now,archivedAt:null};await getDb().batch([getDb().insert(records).values(r),getDb().insert(revisions).values({id:crypto.randomUUID(),recordId:r.id,ownerId:uid,version:1,name:r.name,body:r.body,createdAt:now})]);return result({record:publicRecord(r)},201);}catch(e){return fail(e);}}
