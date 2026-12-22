import {renderSyllabus} from './syllabus.js';

const compactTitle=(title,brand)=>{const suffix=` | ${brand}`;const words=String(title).split(' | ')[0].split(/\s+/);while(words.length>1&&words.join(' ').length+suffix.length>60)words.pop();return `${words.join(' ')}${suffix}`;};
const conciseDescription=text=>{const sentence=String(text).split(/(?<=[.!?])\s+/)[0].trim();if(sentence.length<=155)return sentence;const cut=sentence.slice(0,152);return `${cut.slice(0,cut.lastIndexOf(' '))}…`;};

const pages={
  'Azure Data Engineering':{
    title:'Azure Data Engineer Training in Hyderabad | Online Course',
    description:'Azure Data Engineer course in Hyderabad and live online across India. Learn Azure Data Factory, ADLS Gen2, Databricks, Synapse, SQL and PySpark with guided projects.',
    answer:'A practical Azure data engineer learning path connects SQL and Python foundations with cloud storage, orchestration, Spark transformation and production operations.'
  },
  'Azure Data Factory':{
    title:'Azure Data Factory Training in Hyderabad | ADF Course Online',
    description:'Learn Azure Data Factory in Hyderabad or online: pipelines, linked services, datasets, integration runtimes, triggers, monitoring and incremental ETL project practice.',
    answer:'Azure Data Factory training develops practical skills for connecting sources, orchestrating data movement and monitoring repeatable cloud pipelines.'
  },
  'Azure Databricks':{
    title:'Azure Databricks Training in Hyderabad | Online Course',
    description:'Study Azure Databricks in Hyderabad or online with Spark, PySpark, Delta Lake, notebooks, jobs, lakehouse architecture and hands-on data engineering projects.',
    answer:'Azure Databricks training covers distributed data processing and lakehouse workflows, from notebook transformations to scheduled jobs and monitoring.'
  },
  'Azure Administrator AZ-104':{
    title:'Azure Administrator Training in Hyderabad | AZ-104 Course',
    description:'Prepare for Azure Administrator AZ-104 with training in Hyderabad or live online. Cover identity, governance, compute, storage, networking, monitoring and Microsoft Learn exam objectives.',
    answer:'Azure Administrator AZ-104 training focuses on managing cloud resources, identities, networks, storage and monitoring through practical administration scenarios.'
  },
  'Azure DevOps':{
    title:'Azure DevOps Training in Hyderabad | CI/CD Course Online',
    description:'Learn Azure DevOps in Hyderabad or online: Git repositories, boards, YAML pipelines, build and release practices, Azure deployment and CI/CD project work.',
    answer:'Azure DevOps training connects source control and work tracking with repeatable build, test and deployment pipelines.'
  },
  'Microsoft Fabric Data Engineering':{
    title:'Microsoft Fabric Data Engineering Training in Hyderabad',
    description:'Learn Microsoft Fabric data engineering in Hyderabad or live online with OneLake, lakehouses, pipelines, notebooks, PySpark, SQL, governance and DP-700 preparation.',
    answer:'Microsoft Fabric data engineering training teaches how to ingest, transform, secure and monitor analytics data using Fabric pipelines, lakehouses and notebooks.'
  },
  'Microsoft Fabric Data Factory':{
    title:'Microsoft Fabric Data Factory Training | Hyderabad & Online',
    description:'Learn Microsoft Fabric Data Factory in Hyderabad or online: data pipelines, copy activity, orchestration, connections, monitoring and practical ingestion projects.',
    answer:'Fabric Data Factory training focuses on low-code data movement and orchestration patterns used to load analytics data into Fabric.'
  },
  'Fabric Lakehouse':{
    title:'Microsoft Fabric Lakehouse Training in Hyderabad | OneLake',
    description:'Learn Microsoft Fabric lakehouse concepts in Hyderabad or online: OneLake, Delta tables, notebooks, Spark, SQL analytics, medallion patterns and project practice.',
    answer:'Fabric lakehouse training explains how files, managed tables, Spark engineering and SQL analytics fit into a shared OneLake-based workflow.'
  },
  'Fabric Data Warehouse':{
    title:'Microsoft Fabric Data Warehouse Training | Hyderabad & Online',
    description:'Study Microsoft Fabric Data Warehouse in Hyderabad or online: T-SQL, dimensional modeling, ingestion, security, performance and analytics-ready data design.',
    answer:'Fabric data warehouse training develops SQL-centric modeling and analytics skills within Microsoft Fabric.'
  },
  'DP-600 Certification Preparation':{
    title:'DP-600 Training in Hyderabad | Fabric Analytics Engineer',
    description:'Prepare for DP-600 in Hyderabad or online with Microsoft Fabric analytics engineering, data preparation, semantic models, security and current Microsoft Learn objectives.',
    answer:'DP-600 preparation connects Fabric data preparation and analytics asset management with semantic model design and the exam study guide.'
  },
  'DP-700 Certification Preparation':{
    title:'DP-700 Training in Hyderabad | Fabric Data Engineer',
    description:'Prepare for DP-700 in Hyderabad or online with Microsoft Fabric ingestion, transformation, lakehouse, warehouse, security, monitoring and current exam objectives.',
    answer:'DP-700 preparation covers the Fabric data engineering skills in Microsoft’s published study guide, supported by hands-on learning exercises.'
  },
  'Apache Spark':{
    title:'Apache Spark Training in Hyderabad | Online Spark Course',
    description:'Learn Apache Spark in Hyderabad or online: distributed processing, DataFrames, Spark SQL, partitioning, joins, performance and project-based practice.',
    answer:'Apache Spark training introduces distributed execution and practical patterns for transforming data at scale.'
  },
  'PySpark':{
    title:'PySpark Training in Hyderabad | Online PySpark Course',
    description:'Learn PySpark in Hyderabad or online with DataFrames, transformations, joins, windows, Spark SQL, Delta patterns and data engineering projects.',
    answer:'PySpark training helps learners build distributed data transformations using Python and Apache Spark DataFrames.'
  },
  'SQL':{
    title:'SQL Training in Hyderabad | Online SQL Course',
    description:'Learn SQL in Hyderabad or live online: joins, grouping, subqueries, window functions, data modeling and hands-on query practice for analytics roles.',
    answer:'SQL training builds query skills for analyzing, validating and transforming relational data.'
  },
  'Python for Data Engineering':{
    title:'Python for Data Engineering Training in Hyderabad',
    description:'Learn Python for data engineering in Hyderabad or online: data structures, files, APIs, SQL, reusable scripts, testing and pipeline automation.',
    answer:'Python for data engineering training focuses on writing maintainable code to move, validate and prepare data.'
  },
  'Power BI':{
    title:'Power BI Training in Hyderabad | Online Power BI Course',
    description:'Learn Power BI in Hyderabad or online: Power Query, data modeling, DAX, semantic models, dashboards and practical business reporting.',
    answer:'Power BI training combines data preparation, semantic modeling and report design to create useful analytics experiences.'
  }
};

const infoPages={
  'azure-training-in-hyderabad':{
    title:'Microsoft Azure Training in Hyderabad | Online Azure Courses',
    description:'Compare Microsoft Azure courses in Hyderabad or online across India, including AZ-900, AZ-104, Azure Data Engineer, Data Factory, Databricks and Azure DevOps.',
    answer:'Microsoft Azure training helps learners build cloud skills through role-focused courses in fundamentals, administration, data engineering, integration and DevOps.',
    deliveryCopy:'This page is for learners looking for Azure classroom training in Hyderabad. The institute must confirm whether a classroom batch is available and provide its current venue, dates and fees before you plan an onsite visit.'
  },
  'azure-training-online':{
    title:'Microsoft Azure Online Training in India | Live Courses',
    description:'Learn Microsoft Azure online from anywhere in India. Compare instructor-led AZ-900, AZ-104, Azure Data Engineering, Data Factory, Databricks and DevOps courses.',
    answer:'Microsoft Azure online training gives learners across India a remote way to study cloud fundamentals, administration, data engineering and DevOps.',
    deliveryCopy:'This page is for learners who want instructor-led Azure classes online from anywhere in India. Ask the institute to confirm live session times, software or cloud lab access, prerequisites and the current batch schedule.'
  },
  'microsoft-fabric-training-in-hyderabad':{
    title:'Microsoft Fabric Training in Hyderabad | Live Online Courses',
    description:'Learn Microsoft Fabric in Hyderabad or live online across India. Explore data engineering, Data Factory, lakehouse, warehouse, DP-600 and DP-700 courses.',
    answer:'Microsoft Fabric training introduces the platform and builds practical skills across data engineering, orchestration, lakehouses, warehouses and analytics.',
    deliveryCopy:'This page is for learners seeking Microsoft Fabric classroom training in Hyderabad. Confirm classroom availability, venue, dates and fees with the institute before planning an onsite visit.'
  },
  'microsoft-fabric-training-online':{
    title:'Microsoft Fabric Online Training in India | Live Courses',
    description:'Study Microsoft Fabric online from anywhere in India. Explore data engineering, Data Factory, OneLake, lakehouse, warehouse, Power BI, DP-600 and DP-700 learning paths.',
    answer:'Microsoft Fabric online training brings platform concepts and practical analytics workflows to remote learners across India.',
    deliveryCopy:'This page is for learners seeking instructor-led Microsoft Fabric classes online from anywhere in India. Ask the institute about live session times, lab access, prerequisites and current batch availability.'
  },
  'data-engineering-training-in-hyderabad':{
    title:'Data Engineering Training in Hyderabad | Online Course',
    description:'Learn data engineering in Hyderabad or online across India with SQL, Python, pipelines, data modeling, cloud platforms and practical project workflows.',
    answer:'Data engineering training develops core skills for ingesting, modeling, transforming, testing and operating reliable data pipelines.',
    deliveryCopy:'This page is for learners seeking data engineering classroom training in Hyderabad. Confirm current onsite batch availability, venue, timing and fees with the institute.'
  },
  'data-engineering-training-online':{
    title:'Online Data Engineering Training in India | Live Course',
    description:'Learn data engineering online across India with SQL, Python, data modeling, pipelines, Azure, Microsoft Fabric and guided project workflows.',
    answer:'Online data engineering training develops pipeline foundations and connects those skills to Azure and Microsoft Fabric workloads.',
    deliveryCopy:'This page is for remote learners across India. Ask the institute to confirm live online batch timings, lab requirements, prerequisites and current fees.'
  }
};

const topicClusters={
  'Microsoft Azure':['Azure Data Factory','Azure Data Lake Storage','Azure Synapse Analytics','Azure Databricks'],
  'Microsoft Fabric':['Microsoft Fabric Data Factory','Fabric Lakehouse','Fabric Data Warehouse','OneLake','Fabric Data Pipelines'],
  'Big Data Engineering':['Apache Spark','PySpark','Databricks','Delta Lake'],
  'Core Data Engineering':['SQL','Python for Data Engineering','Data Modelling','Data Pipelines','Git and GitHub'],
  'Analytics and Business Intelligence':['Power BI','DAX','Power Query','Semantic Models','Fabric Analytics'],
  'AI and Modern Data Engineering':['Azure AI Services','Azure OpenAI','Generative AI','Enterprise RAG Applications']
};

export function optimizeInfoPage(html,slug,brand,escapeHtml){
  const entry=infoPages[slug];
  if(!entry)return html;
  const fullTitle=compactTitle(entry.title,brand);
  const description=conciseDescription(entry.description);
  html=html.replace(/<title>[^<]*<\/title>/,`<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${escapeHtml(description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${escapeHtml(fullTitle)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${escapeHtml(description)}">`);
  const online=slug.endsWith('-online');
  const infoPairs={'azure-training-in-hyderabad':'azure-training-online','azure-training-online':'azure-training-in-hyderabad','microsoft-fabric-training-in-hyderabad':'microsoft-fabric-training-online','microsoft-fabric-training-online':'microsoft-fabric-training-in-hyderabad','data-engineering-training-in-hyderabad':'data-engineering-training-online','data-engineering-training-online':'data-engineering-training-in-hyderabad'};
  const paired=infoPairs[slug];
  const switchLink=paired?`<div class="delivery-switch"><span>${online?'Want classroom learning in Hyderabad?':'Prefer remote learning from India?'}</span><a href="/${paired}/">${online?'View Hyderabad training':'View online training'} →</a></div>`:'';
  const qa=[
    ['What can I learn in this program?',entry.answer],
    [online?'Can I join the live online course from anywhere in India?':'Can I attend this course in a Hyderabad classroom?',online?'Live online batches are intended for learners across India. Ask the institute to confirm the next schedule, time and remote lab arrangements.':'Classroom availability in Hyderabad depends on the current batch. Ask the institute to confirm the venue, dates and onsite format.'],
    ['How do I get current course fees and dates?','Send a course enquiry or request a free demo. The institute can confirm current fees, batch dates, duration and venue details.']
  ];
  const section=`<section class="geo-search-panel"><span class="eyebrow">${online?'LIVE ONLINE · INDIA':'CLASSROOM ENQUIRIES · HYDERABAD'}</span><h2>${escapeHtml(entry.title.split(' | ')[0])}</h2><p>${escapeHtml(entry.answer)}</p><p>${escapeHtml(entry.deliveryCopy)}</p><h3>Quick answers</h3><div class="faq-list">${qa.map(([q,a])=>`<details open><summary>${escapeHtml(q)}<span>+</span></summary><p>${escapeHtml(a)}</p></details>`).join('')}</div></section>`;
  html=html.replace('</main>',`${section.replace('<h3>Quick answers</h3>',`${switchLink}<h3>Quick answers</h3>`)}</main>`);
  const schema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:qa.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))};
  return html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script></head>`);
}

export function optimizeCoursePage(html,course,brand,escapeHtml,allCourses,delivery='hyderabad',canonicalUrl){
  if(course.name==='Azure Data Engineering' && html.includes('Azure Data Engineer Training in Hyderabad with Microsoft Fabric')){
    const online=delivery==='online';
    const entry=pages[course.name];
    const title=online?'Azure Data Engineer Online Training':'Azure Data Engineer Training Hyderabad';
    const description=online?'Learn Azure Data Engineering online with Azure Data Factory, Databricks, PySpark and Microsoft Fabric. Review the syllabus and ask about current batches.':'Explore Azure Data Engineer training in Hyderabad with Azure Data Factory, Databricks, PySpark and Fabric. Review the syllabus and ask about current batches.';
    const fullTitle=compactTitle(title,brand);
    const optimized=html
      .replace(/<title>[^<]*<\/title>/,`<title>${escapeHtml(fullTitle)}</title>`)
      .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${escapeHtml(description)}">`)
      .replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${escapeHtml(fullTitle)}">`)
      .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${escapeHtml(description)}">`)
      .replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${escapeHtml(canonicalUrl||'')}">`)
      .replace(/<meta property="og:url" content="[^"]*">/,`<meta property="og:url" content="${escapeHtml(canonicalUrl||'')}">`);
    return online?optimized.replace('<main>',`<main><p class="muted">online training for learners across India</p>`):optimized;
  }
  const online=delivery==='online';
  const entry=pages[course.name];
  const baseTitle=online?`${course.name} Online Training`:`${course.name} Training in Hyderabad`;
  const title=baseTitle;
  const description=online?`${course.name} online training with guided practice. Review prerequisites and ask about current live batch options.`:`${course.name} training in Hyderabad with guided practice. Review prerequisites and ask about current batch options.`;
  const answer=entry?.answer||`${course.name} training introduces the concepts, tools and practical workflow used to solve relevant data and analytics problems.`;
  const fullTitle=compactTitle(title,brand);
  html=html.replace(/<title>[^<]*<\/title>/,`<title>${escapeHtml(fullTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${escapeHtml(description)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${escapeHtml(fullTitle)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${escapeHtml(description)}">`)
    .replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${escapeHtml(canonicalUrl||'')}">`)
    .replace(/<meta property="og:url" content="[^"]*">/,`<meta property="og:url" content="${escapeHtml(canonicalUrl||'')}">`)
    .replace(`<h1>${escapeHtml(course.name)} Training</h1>`,`<h1>${escapeHtml(title.split(' | ')[0])}</h1>`);
  const formatText=online?'Instructor-led online training for learners across India':'Hyderabad classroom availability depends on the current batch; confirm venue details with the institute';
  const locationText=online?'Join remotely from anywhere in India. Confirm live session times, lab access, prerequisites and the next online batch with the institute.':'For Hyderabad classroom learners, confirm the current onsite batch, venue, dates and fees with the institute before planning a visit.';
  html=html.replace('<b>Online live or Hyderabad classroom</b>',`<b>${escapeHtml(formatText)}</b>`)
    .replace('Training is intended for learners in Hyderabad and live online students across India. Specific venue, batch dates, duration and fees are confirmed by the institute; no unverified address or schedule is published here.',escapeHtml(locationText));
  html=html.replace(/<div class="syllabus">[\s\S]*?(?=<\/section><section class="content-block" id="project")/,renderSyllabus(course,escapeHtml));
  const localAnswer=online?`${title.split(' | ')[0]} is delivered remotely for learners across India. Ask the institute to confirm the live schedule, remote lab setup and current fees.`:`${title.split(' | ')[0]} is for learners seeking classroom training in Hyderabad. Ask the institute to confirm whether an onsite batch is available and request the venue, dates and current fees.`;
  const questions=[
    [`What is ${course.name} training?`,answer],
    [`What skills will I learn in ${course.name}?`,`The curriculum introduces ${course.name} concepts, guided implementation, troubleshooting and a project workflow. The current batch syllabus should be confirmed with the institute.`],
    [`Who should take ${course.name} training?`,`Students, graduates and working professionals interested in ${course.name}, cloud, data engineering or analytics can review the prerequisites and ask the institute whether this course fits their experience.`],
    [`What are the prerequisites for ${course.name}?`,'Prerequisites vary by course. Basic computer skills are useful; SQL, Python or prior cloud experience may help for technical topics. Ask for the current course prerequisites before enrolling.'],
    [`Does the ${course.name} course include hands-on projects?`,'The course page outlines guided exercises and a capstone-style workflow. Confirm the exact project scope, lab access and tools available in the selected batch.'],
    [online?`Can I attend ${course.name} training online from anywhere in India?`:`Is ${course.name} classroom training available in Hyderabad?`,localAnswer],
    [`How long is the ${course.name} course?`,'Duration depends on the topic and batch schedule. Contact the institute for the current course duration and class timings.'],
    [`What is the fee for ${course.name} training?`,'Fees can change by course and batch. Request current pricing from the institute; no unverified fee is published on this page.'],
    [`Does ${course.name} training include certification preparation?`,'Where a related Microsoft certification applies, the course can support exam preparation. Check the current Microsoft Learn study guide and confirm the course scope; exam fees are not assumed to be included.'],
    [`Does ${course.name} training guarantee a job?`,'No. Training can help develop skills, but employment depends on your experience, performance and employer requirements. No job guarantee is made.'],
    [`Can I book a free ${course.name} demo?`,'Use the demo request form on this page. Demo delivery must be configured through the institute form provider, and the team can confirm an available session.']
  ];
  const related=(topicClusters[course.category]||[]).map(name=>allCourses.find(item=>item.name===name)).filter(item=>item&&item.slug!==course.slug).slice(0,4);
  const supporting=related.length?`<div class="supporting-topics"><h3>Related skills and course topics</h3><p>Build adjacent skills that connect with ${escapeHtml(course.name)} in practical data and analytics workflows:</p><ul>${related.map(item=>`<li><a href="/${online&&item.onlineSlug?item.onlineSlug:item.slug}/">${escapeHtml(item.name)} ${online&&item.onlineSlug?'online training':'training'}</a></li>`).join('')}</ul></div>`:'';
  const switchSlug=online?course.slug:(course.onlineSlug||'');
  const switchLink=switchSlug?`<div class="delivery-switch"><span>${online?'Prefer an onsite option?':'Prefer remote learning?'}</span><a href="/${switchSlug}/">${online?'Check Hyderabad classroom training':'View the online course for India'} →</a></div>`:'';
  html=html.replace(/<section class="content-block" id="faqs">[\s\S]*?<\/section>/,'');
  const section=`<section class="geo-search-panel course-faq-panel" id="faqs"><span class="eyebrow">${online?'LIVE ONLINE · INDIA':'CLASSROOM ENQUIRIES · HYDERABAD'}</span><h2>${escapeHtml(title.split(' | ')[0])}</h2><p>${escapeHtml(answer)}</p><p>${escapeHtml(locationText)}</p>${switchLink}${supporting}<h3>Frequently asked questions</h3><div class="faq-list">${questions.map(([q,v])=>`<details open><summary>${escapeHtml(q)}<span>+</span></summary><p>${escapeHtml(v)}</p></details>`).join('')}</div></section>`;
  html=html.replace('</main>',`${section}</main>`);
  const faqSchema={'@context':'https://schema.org','@type':'FAQPage',mainEntity:questions.map(([q,v])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:v}}))};
  return html.replace('</head>',`<script type="application/ld+json">${JSON.stringify(faqSchema).replace(/</g,'\\u003c')}</script></head>`);
}

