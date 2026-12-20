import { build } from 'esbuild';
await build({entryPoints:['src/App.tsx'],bundle:true,outfile:'.test-build/App.mjs',format:'esm',platform:'node',packages:'external',jsx:'automatic'});
