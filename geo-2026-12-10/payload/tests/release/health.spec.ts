import {test,expect} from '@playwright/test';
test('Health identifies the GEO release and remains uncached',async({request})=>{
 const response=await request.get('/api/health');expect(response.status()).toBe(200);expect(response.headers()['cache-control']).toContain('no-store');const health=await response.json();expect(health.status).toBe('ok');expect(health.service).toBe('zenith-porcelain');expect(health.version).toBe('geo-2026-12-10');expect(Number.isNaN(Date.parse(health.timestamp))).toBe(false);
});
