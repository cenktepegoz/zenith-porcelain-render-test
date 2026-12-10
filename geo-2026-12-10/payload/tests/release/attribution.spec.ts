import {test, expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import ts from 'typescript';

const compiled=(file:string)=>ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;

test('Dış yönlendirme alan adı korunur; kişisel URL, sorgu ve form verisi gönderilmez', async ({page})=>{
  const google:string[]=[];
  await page.route(/https:\/\/.*(googletagmanager|google-analytics)\.com\/.*/, async route=>{
    google.push(route.request().url());await route.fulfill({status:200,contentType:'application/javascript',body:'/* mock only */'});
  });
  await page.goto('/');
  await page.evaluate(()=>{
    history.replaceState({},'', '/?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=PRIVATE_PROJECT&email=private%40example.com');
    Object.defineProperty(document,'referrer',{configurable:true,value:'https://chatgpt.com/c/PRIVATE_CONVERSATION?email=private@example.com'});
  });
  // Load only the analytics library; all Google requests remain mocked.
  await page.evaluate(code=>{const script=document.createElement('script');script.nonce=document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce||'';script.textContent=code;document.head.appendChild(script);}, `(()=>{const exports={};${compiled('app/lib/ga4.ts')};window.__qaGa4=exports.createGa4({measurementId:'G-QATEST123'});})();`);
  expect(google).toHaveLength(0);
  await page.evaluate(()=>{(window as any).__qaGa4.setConsent('accepted');(window as any).__qaGa4.page({path:'/',type:'home',language:'tr'});});
  await expect.poll(()=>google.length).toBe(1);
  const calls=await page.evaluate(()=>(window as any).dataLayer.map((args:any)=>Array.from(args)));
  const config=calls.find((args:any)=>args[0]==='config') as any;
  expect(config[2].page_referrer).toBe('https://chatgpt.com/');
  expect(config[2].campaign_source).toBe('chatgpt.com');
  expect(config[2].campaign_medium).toBe('referral');
  expect(config[2].page_location).not.toContain('?');
  expect(calls.filter((args:any)=>args[0]==='set').every((args:any)=>args[1].page_referrer==='https://chatgpt.com/')).toBe(true);
  expect(JSON.stringify(calls)).not.toMatch(/PRIVATE_|private@example/);
});

test('Yerel ve önizleme ortamları açık debug seçimi olmadan üretim GA4 başlatmaz', async ({page})=>{
  await page.goto('/');
  await page.evaluate(code=>{const script=document.createElement('script');script.nonce=document.querySelector<HTMLScriptElement>('script[nonce]')?.nonce||'';script.textContent=code;document.head.appendChild(script);}, `(()=>{const exports={};let created=0;const require=()=>({createGa4:()=>{created++;return {};}});const process={env:{NEXT_PUBLIC_GA4_ID:'G-QATEST123'}};${compiled('app/lib/analytics.ts')};window.__qaResult={analytics:exports.getAnalytics(),created};})();`);
  const result=await page.evaluate(()=>(window as any).__qaResult);
  expect(result).toEqual({analytics:null,created:0});
});
