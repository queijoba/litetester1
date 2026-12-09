import {readFileSync,writeFileSync} from 'node:fs';
const path='src/PJLiteApp.jsx',pkg=JSON.parse(readFileSync('package.json','utf8'));
let app=readFileSync(path,'utf8');
// Legacy build scripts insert historical release entries at the beginning.
// Sort the complete log after all those scripts have run.
const start='        const UPDATE_LOG = [\n';
const at=app.indexOf(start),end=app.indexOf('\n        ];',at);
if(at<0||end<0)throw Error('UPDATE_LOG: missing boundaries');
const lines=app.slice(at+start.length,end).split('\n').filter(l=>l.trim());
const version=l=>{const m=l.match(/versao:\s*'(\d+)\.(\d+)\.(\d+)/);if(!m)throw Error('Unexpected release row: '+l.slice(0,100));return m.slice(1).map(Number)};
const compare=(a,b)=>{const av=version(a),bv=version(b);return bv[0]-av[0]||bv[1]-av[1]||bv[2]-av[2]};
lines.sort(compare);
const expected=pkg.version.match(/^\d+\.\d+\.\d+/)?.[0];
if(version(lines[0]).join('.')!==expected)throw Error('Current release does not match package.json: '+expected);
app=app.slice(0,at+start.length)+lines.map(l=>l.trimEnd().replace(/,?$/,',')).join('\n')+app.slice(end);
writeFileSync(path,app,'utf8');
console.log('✓ Histórico em ordem decrescente; versão atual: '+expected);
