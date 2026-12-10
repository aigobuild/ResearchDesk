import {build} from 'esbuild';
import {spawnSync} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
await mkdir('.sites-runtime',{recursive:true});
await build({entryPoints:['tests/workspace.test.ts'],bundle:true,platform:'node',format:'esm',packages:'external',outfile:'.sites-runtime/workspace.test.mjs'});
const r=spawnSync(process.execPath,['--test','.sites-runtime/workspace.test.mjs'],{stdio:'inherit'});process.exit(r.status??1);
