import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';
import {fileURLToPath} from 'node:url';

const file=path=>fileURLToPath(new URL(path,import.meta.url));
// Standalone page. Reuse the real UI without bundling an account client or endpoint.
export default defineConfig({
 root:file('./demo/'),publicDir:false,
 plugins:[react(),{
  name:'campaign-demo-isolation',
  generateBundle(_options,bundle){
   for(const chunk of Object.values(bundle)){
    if(chunk.type!=='chunk')continue;
    for(const id of Object.keys(chunk.modules)){
     if(/@supabase|\/cloud\/(?:supabaseCloud|jornadasCloud|JornadasHub)\.|\/PJLiteApp\.jsx/.test(id))
      this.error('Unexpected account dependency in the offline demo: '+id);
    }
   }
  }
 }],
 resolve:{alias:[
  {find:/^(?:\.\.?\/)+(?:jornadasCloud|supabaseCloud)\.js$/,replacement:file('./demo/localTable.js')},
  {find:'../appRoutes.js',replacement:file('./demo/navigation.js')},
  {find:'./campaignFlow.js',replacement:file('./demo/flow.js')}
 ]},
 build:{outDir:file('./dist/'),emptyOutDir:false,assetsDir:'demo-assets',
  rollupOptions:{input:file('./demo/campanhas-demo.html')}}
});
