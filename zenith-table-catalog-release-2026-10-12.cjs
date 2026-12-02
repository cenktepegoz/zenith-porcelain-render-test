const fs=require('node:fs'),cp=require('node:child_process'),crypto=require('node:crypto');
const archive='zenith-table-catalog-2026-10-12.tar.gz';
if(crypto.createHash('sha256').update(fs.readFileSync(archive)).digest('hex')!=='39894e978b3289c13a797fa24388ad169cff7b87acaa2d354d272a37b39c09a1')throw Error('Catalog archive checksum mismatch');
const allowed=["app/components/table-catalog.tsx","app/components/table-catalog.css","public/images/zenith-porselen-masa-katalog-render.jpg","integrate-catalog.cjs"];
if(cp.execFileSync('tar',['-tzf',archive],{encoding:'utf8'}).trim().split('\n').some(e=>!allowed.includes(e)))throw Error('Unexpected archive member');
const analytics=fs.readFileSync('app/lib/analytics.ts');
cp.execFileSync('tar',['-xzf',archive]);
cp.execFileSync(process.execPath,['integrate-catalog.cjs'],{stdio:'inherit'});
if(!analytics.equals(fs.readFileSync('app/lib/analytics.ts')))throw Error('Unexpected analytics change');

// Narrow Google Ads measurement CSP fix (2026-11-20).
// Preserve consent handling and every other security directive.
{
  const configFile = 'next.config.ts';
  const before = "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com;";
  const after = before.slice(0, -1) + " https://pagead2.googlesyndication.com;";
  const source = fs.readFileSync(configFile, 'utf8');
  if (source.split(after).length === 2) {
    console.log('Google Ads CSP allowance already present');
  } else {
    if (source.split(before).length !== 2) throw Error('Unexpected CSP baseline; refusing broad policy change');
    fs.writeFileSync(configFile, source.replace(before, after));
    console.log('Added only pagead2.googlesyndication.com to CSP connect-src');
  }
  if (!analytics.equals(fs.readFileSync('app/lib/analytics.ts'))) throw Error('Unexpected analytics change');
}

// Apply the verified interior content after all earlier source overlays.
cp.execFileSync(process.execPath, ['zenith-interior-release-2026-12-02.cjs'], {stdio:'inherit'});

// Apply the approved editorial interface after content overlays.
cp.execFileSync(process.execPath, ['zenith-editorial-release-2026-12-02.cjs'], {stdio:'inherit'});
