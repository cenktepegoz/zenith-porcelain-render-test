const fs = require('node:fs');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const os = require('node:os');
const path = require('node:path');
const archive = path.resolve('zenith-interior-content-2026-12-02.tar.gz');
const expected = '57f312fcdfe65201c44456544ea5a268ab767d385d9a63628ed99a5a0230da09';
if (crypto.createHash('sha256').update(fs.readFileSync(archive)).digest('hex') !== expected) throw new Error('Interior content archive checksum mismatch');
const members = cp.execFileSync('tar', ['-tzf', archive], {encoding:'utf8'}).trim().split('\n');
if (members.some(p => p.startsWith('/') || p.split('/').includes('..') || !(p === 'manifest.json' || p === 'apply-release.cjs' || p.startsWith('payload/')))) throw new Error('Unexpected archive member');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'zenith-interior-content-'));
cp.execFileSync('tar', ['-xzf', archive, '-C', temp]);
const analytics = fs.readFileSync('app/lib/analytics.ts');
cp.execFileSync(process.execPath, [path.join(temp, 'apply-release.cjs'), process.cwd()], {stdio:'inherit'});
if (!analytics.equals(fs.readFileSync('app/lib/analytics.ts'))) throw new Error('Unexpected analytics change');
console.log('Verified interior inspiration content and media applied.');

