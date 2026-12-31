import { renderSyllabus } from './syllabus.js';
import { courseProfiles } from './course-profiles.js';

const DANGLING_WORDS = new Set(['in', 'of', 'for', 'and', 'to', 'with', 'the', 'on', 'at', 'by', 'or']);

const localTitleOverrides = {
  'Microsoft Fabric Data Engineering': 'Microsoft Fabric Data Eng Hyderabad',
  'Microsoft Fabric Data Factory': 'Microsoft Fabric Data Factory Hyderabad',
  'Microsoft Fabric Fundamentals': 'Microsoft Fabric Fundamentals Hyderabad',
  'DP-700 Certification Preparation': 'DP-700 Training in Hyderabad',
  'Distributed Data Processing': 'Distributed Data Processing Hyderabad',
  'Python for Data Engineering': 'Python for Data Engineering Hyderabad'
};

const compactTitle = (title, brand) => {
  const suffix = ` | ${brand}`;
  const words = String(title).split(' | ')[0].split(/\s+/);
  while (words.length > 1 && words.join(' ').length + suffix.length > 60) words.pop();
  while (words.length > 1 && DANGLING_WORDS.has(words[words.length - 1].toLowerCase())) words.pop();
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
    description: 'Microsoft Fabric training in Hyderabad and online: OneLake, Lakehouse, Warehouse, Data Factory, PySpark, KQL, real projects and DP-700 prep.',
    answer: 'Microsoft Fabric training in Hyderabad covers the unified SaaS analytics platform end to end — OneLake, shortcuts, Lakehouse, Data Warehouse, Fabric Data Factory, PySpark notebooks, Real-Time Intelligence (KQL), Git CI/CD and DP-700 exam preparation.',
    deliveryCopy: 'Classroom enquiries are handled at our Amberpet, Hyderabad center (2-3-720/2/31/C, New Maruti Nagar, Hyderabad 500013), with live online IST batches available across India. Call or WhatsApp +91 9951599922 to confirm upcoming batch dates, timings and fees.',
    panelHeading: 'Microsoft Fabric classroom & online FAQs in Hyderabad',
    customFaqs: [
      ['What is covered in Microsoft Fabric training in Hyderabad?', 'The program covers Fabric workspaces and capacities, OneLake and zero-copy shortcuts, Fabric Data Factory pipelines and Dataflows Gen2, Lakehouse with PySpark and Delta tables, Fabric Data Warehouse (T-SQL), Real-Time Intelligence (Eventstream and KQL), governance, Git integration and DP-700 exam preparation.'],
      ['Where is SkillKoder located for Microsoft Fabric classroom enquiries in Hyderabad?', 'Classroom enquiries are handled at 2-3-720/2/31/C, New Maruti Nagar, Amberpet, Hyderabad, Telangana 500013. Learners can also join live instructor-led online batches in IST. Always call or WhatsApp +91 9951599922 to confirm onsite batch availability before visiting.'],
      ['Which Microsoft Fabric certification does this training align with?', 'The engineering track aligns with Microsoft Certified: Fabric Data Engineer Associate (DP-700), covering workspace management, ingestion and transformation, and monitoring/optimization. Verify the latest official exam objectives directly on Microsoft Learn before booking your exam.'],
      ['Can freshers, SQL developers, or BI analysts join Microsoft Fabric training?', 'Yes. Beginners can start with SQL, Python and Microsoft Fabric Fundamentals before moving into Fabric Data Engineering. Experienced SQL/ETL developers and BI analysts can transition directly into Data Factory, Lakehouse, Warehouse and DP-700 tracks.'],
      ['Do I need an Azure account or paid Fabric capacity to practice labs?', 'Lab setup guidance is provided for each batch using supported trial or sandbox options so you can practice pipelines, notebooks, Delta tables and OneLake workflows. Confirm the exact lab environment and prerequisites with our team before enrolling.'],
      ['How is Microsoft Fabric different from Azure Data Engineering?', 'Classic Azure Data Engineering uses separate PaaS services such as ADLS Gen2, ADF, Azure Databricks and Synapse. Microsoft Fabric unifies ingestion, Spark engineering, warehousing, real-time analytics and Power BI in one SaaS workspace over OneLake. Many Hyderabad enterprises use both together via OneLake shortcuts.'],
      ['Are hands-on projects included in the Microsoft Fabric course?', 'Yes. You build end-to-end projects including a Bronze-Silver-Gold medallion Lakehouse, zero-copy OneLake shortcut integration, a Real-Time Intelligence Eventstream + KQL pipeline and Git-backed Dev/Test/Prod deployment workflows.'],
      ['How do I check current fees, duration, and batch timings?', 'Fees and durations vary by track and batch mode (weekday or weekend). Submit the enquiry form, book a free demo class, or call/WhatsApp +91 9951599922 to get the latest schedule and fee details — no unverified fees are published on this site.']
    ]
  },
  'microsoft-fabric-learning-path': {
    title: 'Microsoft Fabric Learning Path Guide',
    description: 'Follow a clear Microsoft Fabric learning path from OneLake fundamentals to Lakehouse, Data Factory, PySpark, Warehouse, KQL and DP-700 preparation.',
    skipPanel: true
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
  if (entry.skipPanel) return html;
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
  const qa = entry.customFaqs || [
    ['What can I learn in this program?', entry.answer],
    [
      online ? 'Can I join the live online course from anywhere in India?' : 'Can I attend this course in a Hyderabad classroom?',
      online
        ? 'Live online batches run in IST for learners across India. Call or WhatsApp +91 9951599922 to confirm the next schedule, timings and lab setup.'
        : 'Classroom enquiries are handled at our Amberpet, Hyderabad center. Confirm current onsite batch dates, timings and fees before visiting.'
    ],
    ['How do I get current course fees and dates?', 'Submit an enquiry, book a free weekend workshop seat, or chat on WhatsApp (+91 9951599922) for current fees, batch dates and duration.']
  ];
  const panelHeading = entry.panelHeading || entry.title.split(' | ')[0];
  const section = `<section class="geo-search-panel" id="faqs"><span class="eyebrow">${online ? 'LIVE ONLINE · INDIA' : 'CLASSROOM ENQUIRIES · HYDERABAD'}</span><h2>${escapeHtml(panelHeading)}</h2><p>${escapeHtml(entry.answer)}</p><p>${escapeHtml(entry.deliveryCopy)}</p>${switchLink}<h3>Quick answers</h3><div class="faq-list">${qa.map(([q, a]) => `<details open><summary>${escapeHtml(q)}<span>+</span></summary><p>${escapeHtml(a)}</p></details>`).join('')}</div></section>`;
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

  const baseTitle = online ? `${course.name} Online Training` : (localTitleOverrides[course.name] || `${course.name} Training in Hyderabad`);
  const h1Title = online ? `${course.name} Online Training` : `${course.name} Training in Hyderabad`;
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
    .replace(`<h1>${escapeHtml(course.name)} Training</h1>`, `<h1>${escapeHtml(h1Title)}</h1>`);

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
  const section = `<section class="geo-search-panel course-faq-panel" id="faqs"><span class="eyebrow">${online ? 'LIVE ONLINE · INDIA' : 'CLASSROOM ENQUIRIES · HYDERABAD'}</span><h2>${escapeHtml(h1Title)}</h2><p>${escapeHtml(answer)}</p><p>${escapeHtml(locationText)}</p>${switchLink}${supporting}<h3>Frequently asked questions</h3><div class="faq-list">${questions.map(([q, v]) => `<details open><summary>${escapeHtml(q)}<span>+</span></summary><p>${escapeHtml(v)}</p></details>`).join('')}</div></section>`;
  html = html.replace('</main>', `${section}</main>`);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(([q, v]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: v } }))
  };
  return html.replace('</head>', `<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g, '\\u003c')}</script></head>`);
}
