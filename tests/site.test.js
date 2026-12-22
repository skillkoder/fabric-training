import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {categories,slugs,localSlugs,onlineSlugs,pageLinks,articles} from '../content.js';

const out=path.resolve('dist');
const pageFile=route=>route==='/'?path.join(out,'index.html'):path.join(out,route.replace(/^\/+|\/+$/g,''),'index.html');
const read=route=>fs.readFileSync(pageFile(route),'utf8');

test('homepage is pre-rendered with SkillKoder positioning, primary paths, SEO and organization schema',()=>{const html=read('/');assert.match(html,/<h1>Build <em>Azure Data Engineering, Fabric<\/em> &amp; Generative AI skills/);assert.match(html,/Explore courses/);assert.match(html,/Book free demo/);assert.match(html,/<link rel="canonical"/);assert.match(html,/EducationalOrganization/)});

test('Google Search Console verification tag is included in representative page heads',()=>{for(const route of ['/','/azure-data-engineer-training-in-hyderabad/','/blog/what-is-microsoft-fabric/']){const html=read(route);const head=html.slice(html.indexOf('<head>'),html.indexOf('</head>'));assert.ok(head.includes('<meta name="google-site-verification" content="qSslI_0yOTZRub3mMn8a6Gqo299LIth--Jfs3lBDg1I">'),`${route} is missing the verification tag`)}});

test('header has the requested navigation and accessible course and resource dropdowns',()=>{const html=read('/');for(const label of ['Home','About','Contact'])assert.ok(html.includes(`>${label}</a>`),`${label} is missing from the header`);assert.match(html,/>Courses <span/);assert.match(html,/>Resources <span/);assert.match(html,/aria-controls="courses-menu"/);assert.match(html,/aria-controls="resources-menu"/);assert.match(html,/Microsoft Azure/);assert.match(html,/Microsoft Fabric/);assert.match(html,/Career guides/)});

test('all requested information, course, article and category routes are generated with useful SEO metadata',()=>{const info=pageLinks.map(([,slug])=>`/${slug}/`);const course=Object.values(localSlugs).map(x=>`/${x}/`);const blog=articles.map(x=>`/blog/${x.slug}/`);const cats=['azure','microsoft-fabric','data-engineering','databricks','pyspark','certifications','career-guidance'].map(x=>`/category/${x}/`);const routes=[...new Set([...info,...course,...blog,...cats,'/all-courses/','/blog/'])];for(const route of routes){const html=read(route);assert.match(html,/<title>[^<]+<\/title>/,`${route} has no title`);assert.match(html,/name="description"/,`${route} has no description`);assert.match(html,/rel="canonical"/,`${route} has no canonical`);assert.match(html,/<main>/,`${route} has no main content`);}});

test('all sitemap pages have unique metadata, one H1 and the shared hero stylesheet',()=>{const sitemap=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8');const routes=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,loc])=>new URL(loc).pathname);assert.equal(routes.length,149);const titles=new Set(),descriptions=new Set();for(const route of routes){const html=read(route);const title=html.match(/<title>(.*?)<\/title>/)?.[1];const description=html.match(/<meta name="description" content="(.*?)"/)?.[1];assert.ok(title,`${route} has no title`);assert.ok(description,`${route} has no description`);assert.equal((html.match(/<h1\b/gi)||[]).length,1,`${route} should have one H1`);assert.ok(html.includes('/assets/site-theme.css'),`${route} is missing the shared design stylesheet`);assert.ok(html.includes('shared-page-hero')||html.includes('azure-data-engineer-hero'),`${route} is missing a shared or reference hero`);assert.ok(!titles.has(title),`duplicate title on ${route}: ${title}`);assert.ok(!descriptions.has(description),`duplicate description on ${route}`);titles.add(title);descriptions.add(description);}});

test('course and blog pages include detail, local intent, answer-first copy and structured data',()=>{let c=read('/dp-700-training-in-hyderabad/');assert.match(c,/Detailed syllabus/);assert.match(c,/Prerequisites/);assert.match(c,/DP-700 Certification Preparation Training in Hyderabad/);assert.match(c,/FAQPage/);assert.match(c,/"@type":"Course"/);assert.match(c,/What are the prerequisites for DP-700 Certification Preparation\?/);assert.match(c,/What is the fee for DP-700 Certification Preparation training\?/);assert.match(c,/Does DP-700 Certification Preparation training guarantee a job\?/);assert.match(c,/<details open><summary>What is DP-700 Certification Preparation training\?/);let b=read('/blog/what-is-microsoft-fabric/');assert.match(b,/In this guide/);assert.match(b,/"@type":"Article"/);assert.match(b,/OneLake/)});

test('all course syllabus modules are expanded on load and include explanations, topics, labs and outcomes',()=>{for(const [route,term] of [['/azure-data-factory-training-in-hyderabad/','Linked services and datasets'],['/dp-700-training-in-hyderabad/','OneLake'],['/pyspark-training-in-hyderabad/','DataFrame']]){const html=read(route);assert.equal((html.match(/<details open><summary><b>MODULE /g)||[]).length,8,`${route} should have eight expanded modules`);assert.match(html,/Module overview/);assert.match(html,/Topics covered/);assert.match(html,/Hands-on practice/);assert.match(html,/Learning outcome/);assert.match(html,new RegExp(term))}});

test('different course families use relevant foundation, engineering, analytics and AI syllabi',()=>{const checks=[['/azure-fundamentals-az-900-training-in-hyderabad/','Cloud computing and shared responsibility'],['/sql-training-in-hyderabad/','SQL and relational data foundations'],['/microsoft-fabric-data-engineering-training-in-hyderabad/','OneLake'],['/dp-600-training-in-hyderabad/','Semantic model'],['/generative-ai-training-in-hyderabad/','Prompting, grounding and RAG workflow']];for(const [route,topic] of checks)assert.match(read(route),new RegExp(topic, 'i'),`${route} is missing its course-family syllabus`)});

test('course pages include relevant secondary-topic links instead of hidden keyword lists',()=>{const azure=read('/azure-data-engineer-training-in-hyderabad/');assert.match(azure,/Related skills and course topics/);assert.match(azure,/Azure Data Factory training/);assert.match(azure,/Azure Databricks training/);const fabric=read('/microsoft-fabric-data-engineering-training-in-hyderabad/');assert.match(fabric,/Fabric Lakehouse training/);assert.match(fabric,/Fabric Data Warehouse training/) });

test('Azure Data Engineer Hyderabad page retains its hero and full learning-page section layout',()=>{const html=read('/azure-data-engineer-training-in-hyderabad/');for(const selector of ['azure-data-engineer-hero','course-hero-form','azure-delivery-strip','id="overview"','id="architecture"','id="syllabus"','id="fabric"','id="projects"','id="roadmap"','id="faqs"','mobile-demo-bar'])assert.ok(html.includes(selector),`Missing page section: ${selector}`);assert.match(html,/<h1>Azure Data Engineer Training in Hyderabad with Microsoft Fabric<\/h1>/);assert.match(html,/<details open><summary><b>MODULE 01/);assert.match(html,/<details open><summary>What is Azure Data Engineering\?/);});

test('shared hero and enquiry layout is applied across representative page types without duplicate booking forms',()=>{for(const route of ['/','/contact/','/free-demo/','/dp-700-training-in-hyderabad/','/blog/what-is-microsoft-fabric/','/azure-training-in-hyderabad/']){const html=read(route);assert.match(html,/shared-page-hero/,`${route} is missing the shared hero`);assert.match(html,/class="databricks-hero-form course-hero-form shared-hero-form/,`${route} is missing the shared enquiry panel`)}for(const route of ['/contact/','/free-demo/']){const html=read(route);assert.equal((html.match(/<form class="lead-form"/g)||[]).length,1,`${route} should have one visible booking form`);assert.doesNotMatch(html,/class="form-panel" id="booking"/,`${route} should not repeat the booking form below the hero`)}const article=read('/blog/what-is-microsoft-fabric/');assert.match(article,/article-hero/);assert.match(article,/href="\/free-demo\/"[^>]*>Request a free demo/);assert.ok(article.indexOf('article-hero')<article.indexOf('<nav class="crumb"'),'article breadcrumb should follow the full-width hero');const azure=read('/azure-training-in-hyderabad/');assert.match(azure,/id="azure-paths"/);assert.match(azure,/Build data on Azure/);assert.match(azure,/Azure Data Factory/);assert.match(azure,/Azure Databricks/);});

test('article hero is outside the constrained content wrapper',()=>{const html=read('/blog/what-is-microsoft-fabric/');assert.ok(html.indexOf('article-hero')<html.indexOf('<div class="page-wrap article-wrap">'))});

test('contact form describes Google Sheets delivery without implying a database is required',()=>{const html=read('/contact/');assert.match(html,/Google Sheets form/);assert.doesNotMatch(html,/database to be configured/)});

test('Azure, Fabric and data engineering geo landing pages include unique intent metadata and direct answers',()=>{for(const route of ['/microsoft-fabric-training-in-hyderabad/','/data-engineering-training-in-hyderabad/']){const html=read(route);assert.match(html,/name="description"/);assert.match(html,/Hyderabad/);assert.match(html,/Quick answers/);assert.match(html,/FAQPage/);assert.match(html,/<details open><summary>(?:What can I learn|Which Azure course should I start)/)}const faq=read('/faq/');assert.match(faq,/How much are the course fees\?/);assert.match(faq,/Does the course fee include the Microsoft certification exam\?/);assert.match(faq,/"@type":"FAQPage"/);assert.match(faq,/<details open><summary>Do I need prior cloud experience\?/)});

test('static sitemap, robots and 404 files are generated',()=>{let s=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8');assert.match(s,/<urlset/);assert.match(s,/azure-data-engineer-training/);assert.match(s,/blog\/what-is-microsoft-fabric/);assert.doesNotMatch(s,/thanks/);let r=fs.readFileSync(path.join(out,'robots.txt'),'utf8');assert.match(r,/Sitemap:/);assert.match(fs.readFileSync(path.join(out,'404.html'),'utf8'),/name="robots" content="noindex/)});

test('legacy course URLs point to their updated local-intent URL',()=>{const oldPage=read('/azure-data-engineer-training/');assert.match(oldPage,/http-equiv="refresh"/);assert.match(oldPage,/azure-data-engineer-training-in-hyderabad/);const newPage=read('/azure-data-engineer-training-in-hyderabad/');assert.match(newPage,/rel="canonical" href="https:\/\/fabric\.skillkoder\.in\/azure-data-engineer-training-in-hyderabad\//)});

test('each course has distinct Hyderabad and India-wide online landing pages',()=>{for(const [course,onlineSlug] of Object.entries(onlineSlugs)){const citySlug=localSlugs[course];const city=read(`/${citySlug}/`);const online=read(`/${onlineSlug}/`);assert.match(city,new RegExp(`canonical" href="https:\\/\\/fabric\\.skillkoder\\.in\\/${citySlug}\\/`));assert.match(online,new RegExp(`canonical" href="https:\\/\\/fabric\\.skillkoder\\.in\\/${onlineSlug}\\/`));assert.match(city,new RegExp(`href="/${onlineSlug}/"`));assert.match(online,new RegExp(`href="/${citySlug}/"`));assert.match(online,/online training for learners across India|Join remotely from anywhere in India/);assert.match(city,/CLASSROOM ENQUIRIES.*HYDERABAD/)}})

test('forms use the configured public HTTPS Apps Script endpoint',()=>{let html=read('/free-demo/');assert.match(html,/<form class="lead-form" method="post" action="#"/);assert.ok(html.includes('formEndpoint":"https://script.google.com/macros/s/'));const js=fs.readFileSync(path.join(out,'assets','site.js'),'utf8');assert.match(js,/Online form delivery is not configured yet/);assert.match(js,/target\.protocol!=='https:'/);assert.match(js,/location\.assign\('\/thanks\/'\)/)});

test('lead forms map fields to Apps Script, avoid preflight and require a success response',async()=>{
  const js=fs.readFileSync(path.join(out,'assets','site.js'),'utf8');
  const values={kind:'demo',website:'',fullName:'Test Learner',email:'learner@example.test',mobile:'+91 90000 00000',course:'Azure Data Engineering',preferredDate:'2026-06-15',preferredTime:'Morning',mode:'Online live'};
  let submitHandler,request,redirect,feedback={textContent:''},button={disabled:false,textContent:'Book My Free Demo',innerHTML:''};
  const form={
    addEventListener:(type,handler)=>{if(type==='submit')submitHandler=handler},
    querySelector:selector=>selector==='.form-feedback'?feedback:selector==='button[type="submit"]'?button:selector==='input[name="kind"]'?{value:values.kind}:null,
    reportValidity:()=>true
  };
  const document={querySelector:()=>null,querySelectorAll:selector=>selector==='.lead-form'?[form]:[],addEventListener:()=>{}};
  const run=async body=>{
    redirect=undefined;
    request=undefined;
    feedback.textContent='';
    const context={
      document,
      window:{INSTITUTE_CONFIG:{formEndpoint:'https://script.google.com/macros/s/test/exec'}},
      location:{href:'https://fabric.skillkoder.in/free-demo/',pathname:'/free-demo/',assign:value=>{redirect=value}},
      URL,
      FormData:class{entries(){return Object.entries(values)[Symbol.iterator]()}},
      fetch:async(...args)=>{request=args;return{ok:true,json:async()=>body}},
      alert:()=>{}
    };
    vm.runInNewContext(js,context);
    await submitHandler({preventDefault:()=>{}});
  };
  await run({status:'success',notification:'sent'});
  assert.equal(request[1].headers['Content-Type'],'text/plain;charset=UTF-8');
  assert.equal(request[1].method,'POST');
  assert.deepEqual(JSON.parse(request[1].body),{
    name:'Test Learner',
    email:'learner@example.test',
    contact:'+91 90000 00000',
    course:'Azure Data Engineering',
    message:'Free demo request\nPreferred date: 2026-06-15\nPreferred time: Morning\nTraining mode: Online live',
    source:'Free demo request',
    page:'/free-demo/'
  });
  assert.equal(redirect,'/thanks/');
  await run({status:'error',message:'The lead destination has not been configured.'});
  assert.equal(redirect,undefined);
  assert.equal(feedback.textContent,'The lead destination has not been configured.');
});

test('all enquiry and demo forms show only name, email, phone and course fields',()=>{
  for(const route of ['/','/contact/','/free-demo/','/azure-data-engineer-training-in-hyderabad/','/blog/what-is-microsoft-fabric/']){
    const html=read(route);
    const forms=[...html.matchAll(/<form class="lead-form"[\s\S]*?<\/form>/g)].map(match=>match[0]);
    assert.ok(forms.length,`${route} should contain an enquiry form`);
    for(const form of forms){
      const fields=[...form.matchAll(/<(?:input|select|textarea)\b[^>]*name="([^"]+)"/g)].map(([,name])=>name).filter(name=>name!=='kind'&&name!=='website');
      assert.deepEqual(fields,['fullName','email','mobile','course'],`${route} should expose only the requested four fields`);
    }
  }
});

test('generated source has no known mojibake and demo dialog uses a valid close symbol',()=>{for(const file of ['build.js','azure-guide.js','seo-landings.js','content.js']){const source=fs.readFileSync(path.resolve(file),'utf8');assert.doesNotMatch(source,/Ã|Â|â€|�/)}const html=read('/');assert.doesNotMatch(html,/Ã|Â|â€|�/);assert.ok(fs.readFileSync(path.resolve('build.js'),'utf8').includes('&times;'))});

test('all course families and 15 starter articles appear in the generated catalogue',()=>{const html=read('/all-courses/');for(const category of Object.keys(categories))assert.ok(html.includes(category),`${category} missing`);assert.equal(articles.length,15);for(const article of articles)assert.ok(fs.existsSync(pageFile(`/blog/${article.slug}/`)),`${article.slug} missing`)});

test('Azure career roadmap displays the infographic without a duplicate text step list',()=>{const html=read('/azure-data-engineer-training-in-hyderabad/');assert.match(html,/azure-data-engineer-roadmap\.svg/);assert.doesNotMatch(html,/class="azure-week-plan"/);assert.doesNotMatch(html,/<b>STEP [1-8]<\/b>/)});
