import { transform } from 'sucrase';
import runtimeCode from './preview-runtime.generated';
import type { CodeData } from './contracts';
export function previewHtml(data:CodeData,origin:string):string{
 const scriptSafe=(s:string)=>s.replace(/<\/script/gi,'<\\/script');
 const policy=`default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' ${origin}; style-src 'unsafe-inline'; img-src data: https:; font-src data:; connect-src 'none';`;
 const base=`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="${policy}">`;
 const css=Object.entries(data.files).filter(([p])=>p.endsWith('.css')).map(([,s])=>s).join('\n');
 if(/\.(tsx|jsx)$/.test(data.entry)){
  const modules:Record<string,string>={};for(const [path,content]of Object.entries(data.files)){if(/\.[jt]sx?$/.test(path))modules[path]=transform(content,{transforms:['typescript','jsx','imports'],filePath:path,production:true}).code;}
  const boot=`const modules=${scriptSafe(JSON.stringify(modules))};const cache={};function load(path){if(path==='react')return {__esModule:true,default:window.React,...window.React};if(path==='react-dom/client')return window.ReactDOM;if(path.endsWith('.css'))return {};if(cache[path])return cache[path].exports;if(!modules[path])throw new Error('Missing module: '+path);const module={exports:{}};cache[path]=module;const require=(name)=>{if(!name.startsWith('.'))return load(name);const pieces=path.split('/');pieces.pop();for(const p of name.split('/')){if(p==='..')pieces.pop();else if(p!=='.')pieces.push(p);}const base=pieces.join('/');const found=[base,base+'.tsx',base+'.ts',base+'.jsx',base+'.js',base+'/index.tsx'].find(p=>p in modules)||base;return load(found);};new Function('require','module','exports',modules[path])(require,module,module.exports);return module.exports;}try{const app=load(${JSON.stringify(data.entry)});window.ReactDOM.createRoot(document.getElementById('root')).render(window.React.createElement(app.default||app.App));}catch(e){document.getElementById('root').textContent=e.message;}`;
  return `<!doctype html><html><head>${base}<style>${css}</style></head><body><div id="root"></div><script>${scriptSafe(runtimeCode)}</script><script>${boot}</script></body></html>`;
 }
 let html=data.files[data.entry]||'<!doctype html><html><head></head><body></body></html>';
 html=html.replace(/<link\b[^>]*href=["']([^"']+)["'][^>]*>/gi,(all,path)=>path.endsWith('.css')?`<style>${data.files[path]||''}</style>`:all);
 html=html.replace(/<script\b([^>]*)src=["']([^"']+)["']([^>]*)><\/script>/gi,(_all,a,path,b)=>`<script${a}${b}>${scriptSafe(data.files[path]||'')}</script>`);
 html=html.includes('<head>')?html.replace('<head>','<head>'+base):base+html;return html;
}
