'use strict';
// Reapply the reviewed source changes only to the verified December baseline.
const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const root=path.resolve(process.argv[2]||'web');
const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'manifest.json'),'utf8'));
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');
const pending=[];
const seen=new Set();
for(const entry of manifest.files){
  if(typeof entry.path!=='string'||entry.path.includes('\\')||entry.path.split('/').some(part=>!part||part==='.'||part==='..')||path.isAbsolute(entry.path)||seen.has(entry.path))throw Error('Invalid manifest path');
  seen.add(entry.path);
  const target=path.join(root,entry.path);
  const payload=entry.after===null?null:fs.readFileSync(path.join(__dirname,'payload',entry.path));
  if(payload!==null&&hash(payload)!==entry.after)throw Error(`Payload checksum mismatch: ${entry.path}`);
  const actual=fs.existsSync(target)?hash(fs.readFileSync(target)):null;
  if(actual!==entry.before&&actual!==entry.after)throw Error(`Source differs from reviewed baseline: ${entry.path}`);
  pending.push({target,payload});
}
// All baseline and payload checks finish before the first mutation.
if(!process.argv.includes('--check'))for(const {target,payload} of pending){if(payload===null)fs.rmSync(target,{force:true});else{fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,payload);}}
console.log(`${process.argv.includes('--check')?'Verified':'Applied'} ${pending.length} GEO source files`);
