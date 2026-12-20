import { build } from 'esbuild';
import { writeFile, mkdir } from 'node:fs/promises';
const result=await build({entryPoints:['src/main.tsx'],bundle:true,write:false,outfile:'preview.js',format:'iife',platform:'browser',target:['es2022'],minify:true,define:{'import.meta.env.PROD':'false','import.meta.env.BASE_URL':'"./"','process.env.NODE_ENV':'"production"','__CONCEPT_PREVIEW__':'true'},loader:{'.woff':'dataurl','.woff2':'dataurl','.ttf':'dataurl'}});
const js=result.outputFiles.find(f=>f.path.endsWith('.js')).text.replace(/<\/script/gi,'<\\/script');
const css=result.outputFiles.find(f=>f.path.endsWith('.css')).text;
await mkdir('preview',{recursive:true});
await writeFile('preview/concept-cards-preview.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#285a4d"><title>Concept Cards · Local preview</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`);
console.log('Created a self-contained local preview. Cloud sign-in is deliberately disabled for file URLs.');
