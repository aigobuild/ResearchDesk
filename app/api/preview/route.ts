import { codeSchema } from '../../../lib/contracts';
import { previewHtml } from '../../../lib/preview';
import { fail,jsonBody,owner,result } from '../../../lib/http';
export async function POST(req:Request){try{await owner();const b=await jsonBody(req,600_000),data=codeSchema.parse(b.data);return result({html:previewHtml(data,new URL(req.url).origin)});}catch(e){return fail(e);}}
