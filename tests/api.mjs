import assert from 'node:assert/strict';
const origin=process.env.WORKSPACE_TEST_URL||'http://127.0.0.1:8788';
const user={ 'oai-authenticated-user-id':'test-workspace-owner','oai-authenticated-user-email':'workspace-tests@sites.test','Content-Type':'application/json'};
async function call(path,method='GET',body,headers=user){const r=await fetch(origin+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)});return{status:r.status,body:await r.json()};}
const unauth=await call('/api/records','GET',undefined,{});assert.equal(unauth.status,401);
const created=[];
for(const[kind,data]of [['code',{entry:'index.html',theme:'orange',files:{'index.html':'<html><head></head><body>Test project</body></html>'}}],['document',{html:'<h1>Test document</h1>',dataset:[['Label','Hours'],['Work','2']],pageSize:'A4',margins:'Normal'}],['research',{sources:[{id:'source1',title:'Test evidence',type:'text',text:'Verified source text.',tags:[],added:new Date().toISOString()}],notes:[{id:'note1',sourceId:'source1',text:'Linked note',quote:'source text'}]}]]){
 const a=await call('/api/records','POST',{kind,name:'Integration '+kind,data});assert.equal(a.status,201,JSON.stringify(a.body));let record=a.body.record;created.push(record.id);
 const b=await call('/api/records/'+record.id,'PATCH',{version:record.version,name:record.name+' saved',data});assert.equal(b.status,200);assert.equal(b.body.record.version,2);
 const reload=await call('/api/records/'+record.id);assert.deepEqual(reload.body.record.data,data);assert.match(reload.body.record.name,/saved$/);
 const other=await call('/api/records/'+record.id,'GET',undefined,{...user,'oai-authenticated-user-id':'another-test-owner'});assert.equal(other.status,404);
 const conflict=await call('/api/records/'+record.id,'PATCH',{version:1,name:'Stale'});assert.equal(conflict.status,409);
 const revisions=await call('/api/records/'+record.id+'/revisions');assert.equal(revisions.body.revisions.length,2);
 const archived=await call('/api/records/'+record.id,'PATCH',{version:2,archived:true});assert.equal(archived.status,200);
}
const invalid=await call('/api/records','POST',{kind:'code',name:'Bad path',data:{entry:'../x',files:{'../x':'bad'},theme:'x'}});assert.equal(invalid.status,400);
const ai=await call('/api/assistant','POST',{provider:'openai',model:'test-model',prompt:'Hello',context:'Test only'});assert.equal(ai.status,428);
for(const url of ['http://example.com','https://127.0.0.1','https://example.com:444','https://user:pass@example.com']){const blocked=await call('/api/sources/fetch','POST',{url});assert.equal(blocked.status,400);}
const source=await call('/api/sources/fetch','POST',{url:'https://example.com'});assert.equal(source.status,200,JSON.stringify(source.body));assert.match(source.body.text,/Example Domain/);
console.log('PASS: 3 record workflows, reload, owner isolation, version conflict, revision history, archive, invalid path, missing AI key, blocked private/unsafe URLs, and real bounded HTTPS import.');
