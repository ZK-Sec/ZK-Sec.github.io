import { expect,test } from '@playwright/test';

test('exported resources preserve source URLs, sample status and language',async ({page,request})=>{
  const json = async (name:string) => (await request.get('/'+name+'.json')).json();
  const {organization,founder}=await json('company');
  expect(organization.founder['@id']).toEqual(founder['@id']);
  const {services}=await json('services');
  for(const entry of services) {
    expect(entry.service.provider['@id']).toEqual(organization['@id']);
    expect(entry.service.serviceOutput.length,entry.canonical).toBeGreaterThan(0);
  }
  const {reports}=await json('reports');
  for(const entry of reports){
    expect(entry.fictional).toBe(true);
    await page.goto(new URL(entry.canonical).pathname);
    await expect(page.locator('link[type="text/markdown"]')).toHaveAttribute('href',entry.markdown);
    const md=await (await request.get(new URL(entry.markdown).pathname)).text();
    expect(md).toContain('APP-01');
    expect(md).toContain('OPS-02');
    expect(md).toContain(entry.canonical);
    expect(md).not.toContain('dataLayer');
  }
  const {guides,tools}=await json('resources');
  expect(tools).toHaveLength(2);
  expect(guides.filter((g:{article:{citation?:string[]}})=>g.article.citation?.length)).toHaveLength(11);
});

test('assistant attribution needs consent and drops conversation paths',async ({page})=>{
  await page.route('https://www.googletagmanager.com/**',r=>r.abort());
  await page.goto('/?note=private',{referer:'https://claude.ai/chat/private'});
  expect(await page.evaluate(()=>Reflect.get(window,'dataLayer'))).toBeUndefined();
  await page.getByRole('button',{name:'Enable analytics'}).click();
  const layer=await page.evaluate(()=>JSON.stringify(Reflect.get(window,'dataLayer')));
  expect(layer).toContain('"campaign_source":"claude.ai"');
  expect(layer).not.toContain('private');
});
