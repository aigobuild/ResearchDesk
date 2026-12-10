import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseCSV,csvText,validPath,validateData} from '../lib/contracts.ts';
import {previewHtml} from '../lib/preview.ts';
import {codeSeed,reactSeed,documentSeed,researchSeed} from '../lib/seeds.ts';
test('CSV preserves quoted commas, quotes, CRLF and multiline cells',()=>{const rows=[['Label','Value'],['A, B','4'],['A "quote"','two\nlines']];assert.deepEqual(parseCSV(csvText(rows)),rows);assert.deepEqual(parseCSV('A,B\r\nX,2\r\n'),[['A','B'],['X','2']]);assert.throws(()=>parseCSV('A,B\n"unfinished,2'));});
test('workspace contracts reject traversal, missing entries and unsafe URLs',()=>{for(const p of ['../bad','/tmp/x','src/../../x','a\\b','a//b'])assert.equal(validPath(p),false);assert.equal(validPath('src/My App.tsx'),true);assert.throws(()=>validateData('code',{...codeSeed,entry:'absent.html'}));assert.throws(()=>validateData('research',{sources:[{...researchSeed.sources[0],url:'javascript:alert(1)'}],notes:[]}));for(const[k,d]of [['code',codeSeed],['code',reactSeed],['document',documentSeed],['research',researchSeed]] as const)assert.ok(validateData(k,d));});
test('HTML preview includes local files and a network-restricted policy',()=>{const page=previewHtml(codeSeed,'http://127.0.0.1:5174');assert.match(page,/connect-src 'none'/);assert.match(page,/invoice.addEventListener/);assert.doesNotMatch(page,/<link[^>]+styles.css/);});
test('React preview compiles TSX and includes the isolated runtime loader',()=>{const page=previewHtml(reactSeed,'http://127.0.0.1:5174');assert.match(page,/ReactDOM/);assert.match(page,/createRoot/);assert.match(page,/useState/);assert.doesNotMatch(page,/<script[^>]*>import React/);});

import {boardSeed} from '../lib/board-seed.ts';
test('boards reject dangling edges, external assets, duplicate IDs and unbounded geometry',()=>{assert.ok(validateData('board',boardSeed));for(const bad of [{...boardSeed,edges:[{id:'bad',source:'missing',target:'brief',label:'bad'}]},{...boardSeed,nodes:[{...boardSeed.nodes[0],x:Infinity}]},{...boardSeed,nodes:[{...boardSeed.nodes[2],src:'https://tracker.test/x.png'}]},{...boardSeed,nodes:[boardSeed.nodes[0],boardSeed.nodes[0]]}])assert.throws(()=>validateData('board',bad));});

import {mergeBoardProposal} from '../lib/board-assistant.ts';
test('assistant additions preserve existing content and reject ID collisions or invalid edges',()=>{const node={...boardSeed.nodes[0],id:'added',x:1600,text:'AI plan'};const result=mergeBoardProposal(boardSeed,{nodes:[node],edges:[]});assert.deepEqual(result.nodes.slice(0,boardSeed.nodes.length),boardSeed.nodes);assert.equal(boardSeed.nodes.length,6);assert.equal(result.nodes.length,7);assert.throws(()=>mergeBoardProposal(boardSeed,{nodes:[boardSeed.nodes[0]],edges:[]}));assert.throws(()=>mergeBoardProposal(boardSeed,{nodes:[node],edges:[{id:'bad',source:'added',target:'missing',label:'bad'}]}));assert.throws(()=>mergeBoardProposal(boardSeed,{nodes:[],edges:[]}));});
