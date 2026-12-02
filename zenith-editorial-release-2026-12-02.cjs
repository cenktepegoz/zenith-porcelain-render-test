// Approved Zenith editorial interface; apply after the existing interior release.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto'),cp=require('node:child_process');
const archive=path.resolve('zenith-editorial-interface-2026-12-02.tar.gz');
const sha=data=>crypto.createHash('sha256').update(data).digest('hex');
if(sha(fs.readFileSync(archive))!=='ca0170417f8979d21df6a306dd0f82ef767d31abc1a2b06b2e92c1ebc6e48290')throw Error('Editorial archive checksum mismatch');
const allowed=["manifest.json","apply-release.cjs","payload/app/components/editorial-navigation.tsx","payload/app/components/navbar.tsx","payload/app/components/english-export-site.tsx","payload/app/editorial-interface.css","payload/app/layout.tsx","payload/app/components/hero.tsx","payload/app/page.tsx","payload/app/components/contact-form.tsx","payload/app/components/export-inquiry-form.tsx","payload/app/components/mobile-dock.tsx","payload/app/installation-service.module.css","payload/app/packaging-resource.module.css","payload/public/fonts/inter-latin-ext.woff2","payload/public/fonts/inter-latin.woff2","payload/public/fonts/newsreader-latin-ext.woff2","payload/public/fonts/newsreader-latin.woff2","payload/public/fonts/OFL-Inter.txt","payload/public/fonts/OFL-Newsreader.txt"];
const members=cp.execFileSync('tar',['-tzf',archive],{encoding:'utf8'}).trim().split('\n');
if(members.length!==allowed.length||members.some(e=>!allowed.includes(e))||new Set(members).size!==members.length)throw Error('Unexpected editorial archive member');
const protectedFiles=['app/lib/analytics.ts','app/sitemap.ts','next.config.ts','app/components/analytics-consent.tsx'];
const snapshots=protectedFiles.map(p=>[p,sha(fs.readFileSync(p))]);
const stage=fs.mkdtempSync(path.join(os.tmpdir(),'zenith-editorial-'));
try{
 cp.execFileSync('tar',['-xzf',archive,'-C',stage]);
 cp.execFileSync(process.execPath,[path.join(stage,'apply-release.cjs'),process.cwd()],{stdio:'inherit'});
 for(const [p,before]of snapshots)if(sha(fs.readFileSync(p))!==before)throw Error('Unexpected protected file change: '+p);
 console.log('Editorial interface verified: existing URLs, analytics and consent preserved.');
}finally{fs.rmSync(stage,{recursive:true,force:true});}
