import { and, desc, eq } from 'drizzle-orm';
import { getDb } from '../db';
import { records } from '../db/schema';
import { HttpError } from './http';
export function publicRecord(r:typeof records.$inferSelect){return {...r,data:JSON.parse(r.body),body:undefined,ownerId:undefined};}
export async function ownedRecord(id:string,ownerId:string){const [r]=await getDb().select().from(records).where(and(eq(records.id,id),eq(records.ownerId,ownerId))).limit(1);if(!r)throw new HttpError(404,'This project was not found in your workspace.');return r;}
export { and,desc,eq };
