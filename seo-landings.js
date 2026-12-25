import { renderSyllabus } from './syllabus.js';
import { courseProfiles } from './course-profiles.js';

const compactTitle = (title, brand) => {
  const suffix = ` | ${brand}`;
  const words = String(title).split(' | ')[0].split(/\s+/);
  while (words.length > 1 && words.join(' ').length + suffix.length > 60) words.pop();
  return `${words.join(' ')}${suffix}`;
};

const conciseDescription = text => {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= 155) return clean;
  const cut = clean.slice(0, 152);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
};

const infoPages = {
  'microsoft-fabric-training-in-hyderabad': {
    title: 'Microsoft Fabric Training in Hyderabad | Live Online Courses',
    description: 'Microsoft Fabric Data Engineering training in Hyderabad & online: OneLake, shortcuts, Lakehouse, Warehouse, Data Factory, PySpark, KQL & DP-700 prep.',
    answer: 'Microsoft Fabric training introduces the unified SaaS platform and builds practical data engineering skills across pipelines, OneLake, Lakehouse, Warehouse and DP-700.',
    deliveryCopy: 'For learners seeking Microsoft Fabric classroom enquiries in Amberpet, Hyderabad (or live online across India). Call or WhatsApp +91 9951599922 to confirm upcoming batch dates, timings and fees.'
  },
  'microsoft-fabric-training-online': {
    title: 'Microsoft Fabric Online Training in India | Live Courses',
    description: 'Live online Microsoft Fabric training across India. Build practical skills in OneLake, Lakehouse, Warehouse, Data Factory, PySpark & DP-700 exam prep.',
    answer: 'Microsoft Fabric online training brings unified analytics engineering workflows, guided labs and DP-700 preparation to remote learners across India.',
    deliveryCopy: 'Join instructor-led Microsoft Fabric batches live online in IST from anywhere in India. Confirm session times, lab setup, prerequisites and fees with our team.'
  },
  'data-engineering-training-in-hyderabad': {
    title: 'Data Engineering Training in Hyderabad | Online Course',
    description: 'Data Engineering training in Hyderabad & online: SQL, Python, Spark, PySpark, Delta Lake, ADF, Databricks & Microsoft Fabric with hands-on projects.',
    answer: 'Data engineering training builds durable skills for ingesting, modeling, transforming, testing and operating reliable batch and streaming pipelines.',
    deliveryCopy: 'For learners seeking Data Engineering classroom enquiries in Amberpet, Hyderabad (or live online across India). Call or WhatsApp +91 9951599922 for upcoming batches and fees.'
  },
  'data-engineering-training-online': {
    title: 'Online Data Engineering Training in India | Live Course',
    description: 'Live online Data Engineering training across India with SQL, Python, Spark, PySpark, Delta Lake, Azure Data Factory, Databricks & Fabric projects.',
    answer: 'Online data engineering training develops pipeline foundations first, then connects them directly to Azure Data Engineering and Microsoft Fabric workloads.',
    deliveryCopy: 'Join instructor-led Data Engineering classes live online in IST from anywhere in India. Ask our team to confirm batch dates, lab requirements and current fees.'
  }
};

export function optimizeInfoPage(html, slug, brand, escapeHtml) {
  const entry = infoPages[slug];
  if (!entry) return html;
  const fullTitle = compactTitle(entry.title, brand);
  const description = conciseDescription(entry.description);
  html = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(fullTitle)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`);
  const online = slug.endsWith('-online');
  const infoPairs = {
    'microsoft-fabric-training-in-hyderabad': 'microsoft-fabric-training-online',
    'microsoft-fabric-training-online': 'microsoft-fabric-training-in-hyderabad',
    'data-engineering-training-in-hyderabad': 'data-engineering-training-online',
    'data-engineering-training-online': 'data-engineering-training-in-hyderabad'
  };
  const paired = infoPairs[slug];
  const switchLink = paired
    ? `<div class="delivery-switch"><span>${online ? 'Want classroom learning in Hyderabad?' : 'Prefer remote learning from India?'}</span><a href="/${paired}/">${online ? 'View Hyderabad training' : 'View online training'} →</a></div>`
    : '';
  const qa = [
    ['What can I learn in this program?', entry.answer],
    [
      online ? 'Can I join the live online course from anywhere in India?' : 'Can I attend this course in a Hyderabad classroom?',
      online
        ? 'Live online batches run in IST for learners across India. Call or WhatsApp +91 9951599922 to confirm the next schedule, timings and lab setup.'
        : 'Classroom enquiries are handled at our Amberpet, Hyderabad center. Confirm current onsite batch dates, timings and fees before visiting.'
    ],
    ['How do I get current course fees and dates?', 'Submit an enquiry, book a free weekend workshop seat, or chat on WhatsApp (+91 9951599922) for current fees, batch dates and duration.']
  ];
  const section = `<section class="geo-search-panel"><span class="eyebrow">${online ? 'LIVE ONLINE · INDIA' : 'CLASSROOM ENQUIRIES · HYDERABAD'}</span><h2>${escapeHtml(entry.title.split(' | ')[0])}</h2><p>${escapeHtml(entry.answer)}</p><p>${escapeHtml(entry.deliveryCopy)}</p>${switchLink}<h3>Quick answers</h3><div class="faq-list">${qa.map(([q, a]) => `<details open><summary>${escapeHtml(q)}<span>+</span></summary><p>${escapeHtml(a)}</p></details>`).join('')}</div></section>`;
  html = html.replace('</main>', `${section}</main>`);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
  return html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script></head>`);
}

export function optimizeCoursePage(html, course, brand, escapeHtml, allCourses, delivery = 'hyderabad', canonicalUrl) {
  const online = delivery === 'online';
  const profile = courseProfiles[course.name];

  if (course.name === 'Azure Data Engineering' && html.includes('Azure Data Engineer Training in Hyderabad with Microsoft Fabric')) {
    const title = online ? 'Azure Data Engineer Online Training' : 'Azure Data Engineer Training Hyderabad';
    const description = conciseDescription(online ? profile.metaDescOnline : profile.metaDescHyd);
    const fullTitle = compactTitle(title, brand);
    let optimized = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`)
      .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(fullTitle)}">`)
      .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`)
      .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(canonicalUrl || '')}">`)
      .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeHtml(canonicalUrl || '')}">`);
    if (online) {
      optimized = optimized
        .replace('<h1>Azure Data Engineer Training in Hyderabad with Microsoft Fabric</h1>', '<h1>Azure Data Engineer Online Training with Microsoft Fabric</h1>')
        .replace('CLASSROOM ENQUIRIES · HYDERABAD · AZURE · MICROSOFT FABRIC · ONLINE', 'LIVE ONLINE · INDIA · AZURE · MICROSOFT FABRIC');
    }
    return optimized;
  }

  const baseTitle = online ? `${course.name} Online Training` : `${course.name} Training in Hyderabad`;
  const description = conciseDescription(online ? profile.metaDescOnline : profile.metaDescHyd);
  const answer = profile.answer;
  const fullTitle = compactTitle(baseTitle, brand);

  html = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeHtml(description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeHtml(fullTitle)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeHtml(description)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${escapeHtml(canonicalUrl || '')}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeHtml(canonicalUrl || '')}">`)
    .replace(`<h1>${escapeHtml(course.name)} Training</h1>`, `<h1>${escapeHtml(baseTitle)}</h1>`);

  const formatText = online
    ? 'Live online instructor-led training (IST) for learners across India'
    : 'Classroom enquiries in Amberpet, Hyderabad & live online options';
  const locationText = online
    ? 'Join remotely in IST from anywhere in India. Call or WhatsApp +91 9951599922 to confirm live timings, lab access and the next online batch.'
    : 'For Hyderabad classroom learners, confirm the current Amberpet onsite batch, dates, timings and fees by calling or WhatsApping +91 9951599922.';

  html = html
    .replace('<b>Live online; ask about Hyderabad classroom batches</b>', `<b>${escapeHtml(formatText)}</b>`)
    .replace(/<div class="syllabus">[\s\S]*?(?=<\/section><section class="content-block[^"]*" id="project")/, renderSyllabus(course, escapeHtml));

  const questions = [
    [`What is ${course.name} training?`, answer],
    ...(profile.extraFaqs || []),
    [`What are the prerequisites for ${course.name}?`, profile.prereqs],
    [
      online
        ? `Can I attend ${course.name} training online from anywhere in India?`
        : `Is ${course.name} classroom training available in Hyderabad?`,
      locationText
    ],
    [`What is the fee and duration for ${course.name} training?`, 'Fees and durations vary by batch. Request current pricing via the enquiry form, free demo page or WhatsApp (+91 9951599922); no unverified fee is published here.'],
    [`Does ${course.name} training guarantee a job?`, 'No. Training develops practical skills, labs and project readiness, while hiring depends on your experience, interview performance and employer requirements.']
  ];

  const related = (profile.related || [])
    .map(name => allCourses.find(item => item.name === name))
    .filter(item => item && item.slug !== course.slug)
    .slice(0, 4);

  const supporting = related.length
    ? `<div class="supporting-topics"><h3>Related skills and course topics</h3><p>Combine ${escapeHtml(course.name)} with complementary skills used on real data teams:</p><ul>${related.map(item => `<li><a href="/${online && item.onlineSlug ? item.onlineSlug : item.slug}/">${escapeHtml(item.name)} ${online && item.onlineSlug ? 'online training' : 'training'}</a></li>`).join('')}</ul></div>`
    : '';

  const switchSlug = online ? course.slug : (course.onlineSlug || '');
  const switchLink = switchSlug
    ? `<div class="delivery-switch"><span>${online ? 'Prefer an onsite option?' : 'Prefer remote learning?'}</span><a href="/${switchSlug}/">${online ? 'Check Hyderabad classroom training' : 'View the online course for India'} →</a></div>`
    : '';

  html = html.replace(/<section class="content-block" id="faqs">[\s\S]*?<\/section>/, '');
  const section = `<section class="geo-search-panel course-faq-panel" id="faqs"><span class="eyebrow">${online ? 'LIVE ONLINE · INDIA' : 'CLASSROOM ENQUIRIES · HYDERABAD'}</span><h2>${escapeHtml(baseTitle)}</h2><p>${escapeHtml(answer)}</p><p>${escapeHtml(locationText)}</p>${switchLink}${supporting}<h3>Frequently asked questions</h3><div class="faq-list">${questions.map(([q, v]) => `<details open><summary>${escapeHtml(q)}<span>+</span></summary><p>${escapeHtml(v)}</p></details>`).join('')}</div></section>`;
  html = html.replace('</main>', `${section}</main>`);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(([q, v]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: v } }))
  };
  return html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script></head>`);
}
