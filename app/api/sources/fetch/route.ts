import {fail,HttpError,jsonBody,owner,result} from '../../../../lib/http';
import {fetchSource} from '../../../../lib/public-source';
export async function POST(req:Request){try{await owner();const b=await jsonBody(req,5000);if(typeof b.url!=='string'||b.url.length>2048)throw new HttpError(400,'Enter a source URL under 2,048 characters.');return result(await fetchSource(b.url));}catch(e){return fail(e)}}
