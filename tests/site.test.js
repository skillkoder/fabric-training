import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {categories, localSlugs, onlineSlugs, pageLinks, articles} from '../content.js';

const out = path.resolve('dist');
const pageFile = route => route === '/' ? path.join(out, 'index.html') : path.join(out, route.replace(/^\/+|\/+$/g, ''), 'index.html');
const read = route => fs.readFileSync(pageFile(route), 'utf8');
const baseUrl = 'https://fabric.skillkoder.in';

const removedRoutes = [
  '/azure-training-in-hyderabad/',
  '/azure-training-online/',
  '/azure-training/',
  '/azure-fundamentals-az-900-training/',
  '/azure-fundamentals-az-900-training-in-hyderabad/',
  '/azure-fundamentals-az-900-training-online/',
  '/azure-administrator-training-in-hyderabad/',
  '/azure-administrator-training-online/',
  '/azure-devops-training-in-hyderabad/',
  '/azure-devops-training-online/',
  '/azure-ai-training/',
  '/azure-ai-training-in-hyderabad/',
  '/azure-ai-training-online/',
  '/azure-openai-training/',
  '/azure-openai-training-in-hyderabad/',
  '/azure-openai-training-online/',
  '/azure-security-networking-training/',
  '/azure-security-networking-training-in-hyderabad/',
  '/azure-security-networking-training-online/',
  '/fabric-data-science-training/',
  '/fabric-data-science-training-in-hyderabad/',
  '/fabric-data-science-training-online/',
  '/power-bi-fabric-training/',
  '/power-bi-fabric-training-in-hyderabad/',
  '/power-bi-fabric-training-online/',
  '/dp-600-training-in-hyderabad/',
  '/dp-600-training-online/',
  '/power-bi-training-in-hyderabad/',
  '/power-bi-training-online/',
  '/dax-training/',
  '/dax-training-in-hyderabad/',
  '/dax-training-online/',
  '/power-query-training/',
  '/power-query-training-in-hyderabad/',
  '/power-query-training-online/',
  '/data-visualization-training/',
  '/data-visualization-training-in-hyderabad/',
  '/data-visualization-training-online/',
  '/semantic-models-training/',
  '/semantic-models-training-in-hyderabad/',
  '/semantic-models-training-online/',
  '/fabric-analytics-training/',
  '/fabric-analytics-training-in-hyderabad/',
  '/fabric-analytics-training-online/',
  '/generative-ai-training/',
  '/generative-ai-training-in-hyderabad/',
  '/generative-ai-training-online/',
  '/enterprise-rag-training/',
  '/enterprise-rag-training-in-hyderabad/',
  '/enterprise-rag-training-online/',
  '/ai-data-engineering-training/',
  '/ai-data-engineering-training-in-hyderabad/',
  '/ai-data-engineering-training-online/',
  '/blog/dp-600-certification-guide/'
];

test('homepage is pre-rendered with Data Engineering positioning and SEO schema', () => {
  const html = read('/');
  assert.match(html, /<h1>Build <em>Data Engineering, Azure<\/em> &amp; Microsoft Fabric skills/);
  assert.match(html, /Explore courses/);
  assert.match(html, /Book free demo/);
  assert.match(html, /<link rel="canonical"/);
  assert.match(html, /EducationalOrganization/);
  assert.doesNotMatch(html, /Generative AI/);
  assert.doesNotMatch(html, /DP-600/);
});

test('non-data-engineering pages are removed from dist', () => {
  for (const route of removedRoutes) {
    assert.equal(fs.existsSync(pageFile(route)), false, `Removed route still exists: ${route}`);
  }
  assert.equal(fs.existsSync(path.join(out, 'CNAME')), true, 'CNAME for fabric.skillkoder.in should exist in dist');
  assert.equal(fs.readFileSync(path.join(out, 'CNAME'), 'utf8').trim(), 'fabric.skillkoder.in');
});

test('no internal links point to missing pages', () => {
  const broken = [];
  const walk = dir => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.html')) {
        const html = fs.readFileSync(full, 'utf8');
        for (const [, href] of html.matchAll(/href="(\/[^"#?]*)"/g)) {
          if (href === '/') continue;
          const asFile = path.join(out, href.replace(/^\/+/, ''));
          const asDirIndex = path.join(out, href.replace(/^\/+|\/+$/g, ''), 'index.html');
          if (!fs.existsSync(asFile) && !fs.existsSync(asDirIndex)) {
            broken.push(`${path.relative(out, full)} -> ${href}`);
          }
        }
      }
    }
  };
  walk(out);
  assert.deepEqual(broken, [], `Broken internal links found:\n${broken.join('\n')}`);
});

test('header has navigation and accessible course/resource dropdowns without removed links', () => {
  const html = read('/');
  for (const label of ['Home', 'About', 'Contact']) assert.ok(html.includes(`>${label}</a>`), `${label} is missing from header`);
  assert.match(html, />Courses <span/);
  assert.match(html, />Resources <span/);
  assert.match(html, /aria-controls="courses-menu"/);
  assert.match(html, /aria-controls="resources-menu"/);
  assert.doesNotMatch(html, /azure-administrator-training|azure-devops-training|generative-ai-training|dp-600-training|power-bi-training/);
});

test('all kept routes are generated with valid SEO metadata', () => {
  const info = pageLinks.map(([, slug]) => `/${slug}/`);
  const course = Object.values(localSlugs).map(x => `/${x}/`);
  const blog = articles.map(x => `/blog/${x.slug}/`);
  const cats = ['azure', 'microsoft-fabric', 'data-engineering', 'databricks', 'pyspark', 'certifications', 'career-guidance'].map(x => `/category/${x}/`);
  const routes = [...new Set([...info, ...course, ...blog, ...cats, '/all-courses/', '/blog/'])];
  for (const route of routes) {
    const html = read(route);
    assert.match(html, /<title>[^<]+<\/title>/, `${route} has no title`);
    assert.match(html, /name="description"/, `${route} has no description`);
    assert.match(html, /rel="canonical"/, `${route} has no canonical`);
    assert.match(html, /<main>/, `${route} has no main content`);
  }
});

test('all sitemap pages have unique metadata, one H1, and target base URL', () => {
  const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
  const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, loc]) => {
    assert.ok(loc.startsWith(baseUrl), `Unexpected base URL in sitemap: ${loc}`);
    return new URL(loc).pathname;
  });
  assert.ok(routes.length > 0);
  assert.equal(routes.length, 112, `Expected 112 sitemap routes, got ${routes.length}`);
  const titles = new Set(), descriptions = new Set();
  for (const route of routes) {
    const html = read(route);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="(.*?)"/)?.[1];
    assert.ok(title, `${route} has no title`);
    assert.ok(description, `${route} has no description`);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${route} should have one H1`);
    assert.ok(html.includes('/assets/site-theme.css'), `${route} is missing shared design stylesheet`);
    assert.ok(html.includes('shared-page-hero') || html.includes('azure-data-engineer-hero'), `${route} is missing hero`);
    assert.ok(!titles.has(title), `duplicate title on ${route}: ${title}`);
    assert.ok(!descriptions.has(description), `duplicate description on ${route}`);
    titles.add(title);
    descriptions.add(description);
  }
});

test('course syllabi are expanded and relevant to Data Engineering', () => {
  for (const [route, term] of [
    ['/azure-data-factory-training-in-hyderabad/', 'Linked services vs datasets'],
    ['/dp-700-training-in-hyderabad/', 'OneLake'],
    ['/pyspark-training-in-hyderabad/', 'DataFrame'],
    ['/sql-training-in-hyderabad/', 'Relational databases'],
    ['/azure-synapse-analytics-training-in-hyderabad/', 'Serverless SQL'],
    ['/linux-fundamentals-training-in-hyderabad/', 'grep'],
    ['/git-github-training-in-hyderabad/', 'gitignore']
  ]) {
    const html = read(route);
    assert.equal((html.match(/<details open><summary><b>MODULE /g) || []).length, 8, `${route} should have eight expanded modules`);
    assert.match(html, new RegExp(term, 'i'));
  }
});

test('each kept course has distinct Hyderabad and India-wide online landing pages', () => {
  for (const [course, onlineSlug] of Object.entries(onlineSlugs)) {
    const citySlug = localSlugs[course];
    const city = read(`/${citySlug}/`);
    const online = read(`/${onlineSlug}/`);
    assert.match(city, new RegExp(`canonical" href="https:\\/\\/fabric\\.skillkoder\\.in\\/${citySlug}\\/`));
    assert.match(online, new RegExp(`canonical" href="https:\\/\\/fabric\\.skillkoder\\.in\\/${onlineSlug}\\/`));
    assert.match(city, new RegExp(`href="/${onlineSlug}/"`));
    assert.match(online, new RegExp(`href="/${citySlug}/"`));
  }
});

test('static sitemap, robots and 404 files are generated cleanly for fabric.skillkoder.in', () => {
  const s = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
  assert.match(s, /<urlset/);
  assert.doesNotMatch(s, /thanks|dp-600|az-900|az-104|power-bi|generative-ai|fabric\.skillkoder\.com/);
  const r = fs.readFileSync(path.join(out, 'robots.txt'), 'utf8');
  assert.match(r, /Sitemap: https:\/\/fabric\.skillkoder\.in\/sitemap\.xml/);
  assert.match(fs.readFileSync(path.join(out, '404.html'), 'utf8'), /name="robots" content="noindex/);
});

test('forms use the configured public HTTPS Apps Script endpoint and four fields', async () => {
  const html = read('/free-demo/');
  assert.ok(html.includes('formEndpoint":"https://script.google.com/macros/s/'));
  for (const route of ['/', '/contact/', '/free-demo/', '/azure-data-engineer-training-in-hyderabad/', '/blog/what-is-microsoft-fabric/']) {
    const pageHtml = read(route);
    const forms = [...pageHtml.matchAll(/<form class="lead-form"[\s\S]*?<\/form>/g)].map(m => m[0]);
    assert.ok(forms.length, `${route} should contain an enquiry form`);
    for (const form of forms) {
      const fields = [...form.matchAll(/<(?:input|select|textarea)\b[^>]*name="([^"]+)"/g)].map(([, n]) => n).filter(n => n !== 'kind' && n !== 'website');
      assert.deepEqual(fields, ['fullName', 'email', 'mobile', 'course']);
    }
  }
  const js = fs.readFileSync(path.join(out, 'assets', 'site.js'), 'utf8');
  const values = { kind: 'demo', website: '', fullName: 'Test Learner', email: 'learner@example.test', mobile: '+91 90000 00000', course: 'Azure Data Engineering' };
  let submitHandler, request, redirect, feedback = { textContent: '' }, button = { disabled: false, textContent: 'Book My Free Demo', innerHTML: '' };
  const form = {
    addEventListener: (t, h) => { if (t === 'submit') submitHandler = h; },
    querySelector: s => s === '.form-feedback' ? feedback : s === 'button[type="submit"]' ? button : s === 'input[name="kind"]' ? { value: values.kind } : null,
    reportValidity: () => true
  };
  const context = {
    document: { querySelector: () => null, querySelectorAll: s => s === '.lead-form' ? [form] : [], addEventListener: () => {} },
    window: { INSTITUTE_CONFIG: { formEndpoint: 'https://script.google.com/macros/s/test/exec' } },
    location: { href: `${baseUrl}/free-demo/`, pathname: '/free-demo/', assign: v => { redirect = v; } },
    URL,
    FormData: class { entries() { return Object.entries(values)[Symbol.iterator](); } },
    fetch: async (...args) => { request = args; return { ok: true, json: async () => ({ status: 'success' }) }; },
    alert: () => {}
  };
  vm.runInNewContext(js, context);
  await submitHandler({ preventDefault: () => {} });
  assert.equal(request[1].method, 'POST');
  assert.equal(JSON.parse(request[1].body).site, 'fabric.skillkoder.in');
  assert.equal(redirect, '/thanks/');
});

test('Google Search Console verification tag is included in representative page heads', () => {
  for (const route of ['/', '/azure-data-engineer-training-in-hyderabad/', '/blog/what-is-microsoft-fabric/']) {
    const html = read(route);
    const head = html.slice(html.indexOf('<head>'), html.indexOf('</head>'));
    assert.ok(head.includes('<meta name="google-site-verification" content="qSslI_0yOTZRub3mMn8a6Gqo299LIth--Jfs3lBDg1I">'), `${route} is missing the verification tag`);
  }
});

test('verified contact details, WhatsApp button and address are rendered', () => {
  for (const route of ['/', '/contact/']) {
    const html = read(route);
    assert.ok(html.includes('support@skillkoder.in'), `${route} missing email`);
    assert.ok(html.includes('+91 9951599922'), `${route} missing phone`);
    assert.ok(html.includes('wa.me/919951599922'), `${route} missing WhatsApp link`);
    assert.ok(html.includes('Amberpet'), `${route} missing Amberpet address`);
    assert.ok(html.includes('500013'), `${route} missing postal code`);
    assert.doesNotMatch(html, /Contact details coming soon/);
  }
  const contact = read('/contact/');
  assert.ok(contact.includes('contact-details-grid'), '/contact/ missing direct contact cards');
});

test('free workshop page, resource kits and gated downloads work properly', async () => {
  const workshop = read('/free-workshop/');
  assert.match(workshop, /Free Weekend Data Engineering/);
  assert.match(workshop, /wa\.me\/919951599922/);
  const resources = read('/free-resources/');
  assert.match(resources, /DP-700 Exam Prep Checklist/);
  assert.match(resources, /Data Engineering Interview Prep Pack/);
  assert.match(resources, /resource-dialog/);
  assert.ok(fs.readFileSync(path.join(out, 'downloads', 'dp-700-study-checklist.txt'), 'utf8').includes('DOMAIN 1'));
  assert.ok(fs.readFileSync(path.join(out, 'downloads', 'data-engineering-interview-pack.txt'), 'utf8').includes('SECTION A'));
  const js = fs.readFileSync(path.join(out, 'assets', 'site.js'), 'utf8');
  const values = { kind: 'resource', website: '', fullName: 'Lead User', email: 'lead@example.test', mobile: '+91 98765 43210', course: 'DP-700 Certification Preparation' };
  let submitHandler, request, redirect, clicked = false;
  const ready = { hidden: true, innerHTML: '' };
  const feedback = { textContent: '' };
  const button = { disabled: false, textContent: 'Unlock & Download →', innerHTML: '' };
  const form = {
    addEventListener: (t, h) => { if (t === 'submit') submitHandler = h; },
    getAttribute: k => ({ 'data-download-url': '/downloads/dp-700-study-checklist.txt', 'data-download-label': 'DP-700 Exam Prep Checklist', 'data-download-file': 'dp-700-study-checklist.txt' }[k] || ''),
    querySelector: s => s === '.resource-download-ready' ? ready : s === '.form-feedback' ? feedback : s === 'button[type="submit"]' ? button : s === 'input[name="kind"]' ? { value: 'resource' } : null,
    reportValidity: () => true
  };
  const context = {
    document: { querySelector: () => null, querySelectorAll: s => s === '.lead-form' ? [form] : [], addEventListener: () => {}, createElement: () => ({ click: () => { clicked = true; }, remove: () => {} }), body: { appendChild: () => {} } },
    window: { INSTITUTE_CONFIG: { formEndpoint: 'https://script.google.com/macros/s/test/exec' } },
    location: { href: `${baseUrl}/free-resources/`, pathname: '/free-resources/', assign: v => { redirect = v; } },
    URL,
    FormData: class { entries() { return Object.entries(values)[Symbol.iterator](); } },
    fetch: async (...args) => { request = args; return { ok: true, json: async () => ({ status: 'success' }) }; },
    alert: () => {}
  };
  vm.runInNewContext(js, context);
  await submitHandler({ preventDefault: () => {} });
  assert.equal(JSON.parse(request[1].body).source, 'Resource download: DP-700 Exam Prep Checklist');
  assert.equal(redirect, undefined, 'Gated download should unlock inline instead of redirecting');
  assert.equal(ready.hidden, false);
  assert.ok(ready.innerHTML.includes('/downloads/dp-700-study-checklist.txt'));
  assert.equal(clicked, true);
});

test('all 14 blog guides and all 7 category pages have substantial content and FAQs', () => {
  for (const article of articles) {
    const route = `/blog/${article.slug}/`;
    const html = read(route);
    const articleHtml = html.match(/<article class="article-content">([\s\S]*?)<\/article>/)?.[1] || '';
    const words = articleHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
    assert.ok(words >= 500, `${route} expected >=500 words, got ${words}`);
    assert.match(html, /FAQPage/, `${route} missing FAQPage schema`);
    assert.match(html, /article-lead-cta/, `${route} missing lead CTA box`);
    assert.ok(html.includes('href="/free-resources/"') || html.includes('href="/free-workshop/"'), `${route} missing funnel links`);
  }
  for (const cat of ['azure', 'microsoft-fabric', 'data-engineering', 'databricks', 'pyspark', 'certifications', 'career-guidance']) {
    const route = `/category/${cat}/`;
    const html = read(route);
    const main = html.match(/<main>([\s\S]*?)<\/main>/)?.[1] || '';
    const words = main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
    assert.ok(words >= 320, `${route} expected >=320 words, got ${words}`);
    assert.match(html, /TOPIC GUIDE/, `${route} missing topic guide section`);
    assert.match(html, /RELATED COURSES/, `${route} missing related courses section`);
  }
});

test('all 32 courses have unique syllabi, capstones, overviews and strong SEO on all 64 pages + 5 hubs', () => {
  const syllabi = new Set(), descs = new Set(), projects = new Set();
  for (const [cat, names] of Object.entries(categories)) {
    for (const name of names) {
      const hyd = read(`/${localSlugs[name]}/`);
      const onl = read(`/${onlineSlugs[name]}/`);
      const hydDesc = hyd.match(/<meta name="description" content="(.*?)"/)?.[1] || '';
      const onlDesc = onl.match(/<meta name="description" content="(.*?)"/)?.[1] || '';
      assert.ok(hydDesc.length >= 120 && hydDesc.length <= 160, `${name} Hyd desc length=${hydDesc.length}`);
      assert.ok(onlDesc.length >= 120 && onlDesc.length <= 160, `${name} Online desc length=${onlDesc.length}`);
      assert.ok(!descs.has(hydDesc), `Duplicate Hyd desc: ${name}`);
      assert.ok(!descs.has(onlDesc), `Duplicate Online desc: ${name}`);
      descs.add(hydDesc);
      descs.add(onlDesc);
      assert.doesNotMatch(hyd, /This instructor-led course connects core concepts with the way teams design/, `${name} still has generic overview`);
      assert.doesNotMatch(hyd, /Work through a representative pipeline: connect a source, validate incoming data/, `${name} still has generic project`);
      const modTitles = [...hyd.matchAll(/<b>MODULE \d+<\/b><span>(.*?)<\/span>/g)].map(([, t]) => t).join('|');
      assert.ok(modTitles.length > 0, `${name} missing module titles`);
      assert.ok(!syllabi.has(modTitles), `Duplicate syllabus found for ${name}`);
      syllabi.add(modTitles);
      const projHeading = hyd.match(/id="project">[\s\S]*?<h2>(.*?)<\/h2>/)?.[1] || '';
      if (name !== 'Azure Data Engineering') {
        assert.ok(projHeading && !projects.has(projHeading), `Duplicate or missing capstone heading for ${name}: ${projHeading}`);
        projects.add(projHeading);
      }
      assert.match(hyd, /FAQPage/);
      assert.match(onl, /FAQPage/);
      assert.match(hyd, /"@type":"Course"/);
      assert.match(onl, /"@type":"Course"/);
    }
  }
  assert.equal(syllabi.size, 32, 'Expected 32 unique course syllabi');
  for (const hub of ['/all-courses/', '/data-engineering-training-in-hyderabad/', '/data-engineering-training-online/', '/microsoft-fabric-training-in-hyderabad/', '/microsoft-fabric-training-online/']) {
    const html = read(hub);
    const desc = html.match(/<meta name="description" content="(.*?)"/)?.[1] || '';
    assert.ok(desc.length >= 120 && desc.length <= 160, `${hub} desc length=${desc.length}`);
    assert.ok(html.includes('<table'), `${hub} missing comparison/picker table`);
  }
});

test('all 4 Data Engineering categories and 14 articles appear in the site', () => {
  const html = read('/all-courses/');
  assert.deepEqual(Object.keys(categories), [
    'Azure Data Engineering',
    'Microsoft Fabric Data Engineering',
    'Big Data Engineering',
    'Core Data Engineering'
  ]);
  for (const cat of Object.keys(categories)) assert.ok(html.includes(cat), `${cat} missing`);
  assert.equal(articles.length, 14);
  for (const article of articles) assert.ok(fs.existsSync(pageFile(`/blog/${article.slug}/`)), `${article.slug} missing`);
});
