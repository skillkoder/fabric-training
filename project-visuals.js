import fs from 'node:fs';
import path from 'node:path';

const trackThemes = {
  'Azure Data Engineering': {
    bg1: '#0b1530', bg2: '#133a6b', accent: '#38bdf8', accent2: '#60a5fa',
    card: '#102347', cardBorder: '#27528c', pillBg: '#163561', tag: 'AZURE DE',
    banner: '/assets/projects/track-azure.png',
    workflowNote: 'Every Azure workflow separates identity, raw/curated storage, repeatable orchestration, distributed compute and monitoring so pipelines can be replayed safely.'
  },
  'Microsoft Fabric Data Engineering': {
    bg1: '#0b1e29', bg2: '#0f4c5c', accent: '#2dd4bf', accent2: '#34d399',
    card: '#0f2d3a', cardBorder: '#1f6473', pillBg: '#14404d', tag: 'FABRIC DE',
    banner: '/assets/projects/track-fabric.png',
    workflowNote: 'Microsoft Fabric unifies ingestion, OneLake storage, Spark notebooks, T-SQL warehouses and Real-Time Intelligence inside governed workspaces.'
  },
  'Big Data Engineering': {
    bg1: '#151230', bg2: '#2e276e', accent: '#fb7185', accent2: '#a78bfa',
    card: '#1e1a44', cardBorder: '#453c8c', pillBg: '#2b2460', tag: 'BIG DATA',
    banner: '/assets/projects/track-bigdata.png',
    workflowNote: 'Distributed pipelines rely on explicit schemas, balanced partitions, minimal shuffles and ACID table logs to deliver reliable results at scale.'
  },
  'Core Data Engineering': {
    bg1: '#0f172a', bg2: '#1e3a5f', accent: '#fb923c', accent2: '#38bdf8',
    card: '#162540', cardBorder: '#2f4e7d', pillBg: '#1e3457', tag: 'CORE DE',
    banner: '/assets/projects/track-core.png',
    workflowNote: 'Strong core habits — version control, clean schemas, idempotent transformations, testing and automation — make every cloud or big-data tool easier to operate.'
  }
};

export const projectImageSlug = name =>
  String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export function projectSvgPath(courseName) {
  return `/assets/projects/${projectImageSlug(courseName)}.svg`;
}

export function trackBannerPath(category) {
  return (trackThemes[category] || trackThemes['Core Data Engineering']).banner;
}

const xmlEsc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

function wrapText(text, maxChars = 22, maxLines = 2) {
  const words = String(text || '').split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
    else {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    }
  }
  if (cur && lines.length < maxLines) lines.push(cur);
  const used = lines.join(' ').split(/\s+/).length;
  if (used < words.length && lines.length) {
    lines[lines.length - 1] = lines[lines.length - 1].replace(/[.,;:!?]?$/, '…');
  }
  return lines;
}

function stepIcon(code, idx, accent) {
  const c = String(code || '').toUpperCase();
  if (/SOURCE|CONTROL|SCHEMA|INIT|DEFINE|BUS|CONTRACT|WORKSPACE|EXTRACT|STREAM|RAW|FILES|LAKE|FOUNDATION/.test(c)) {
    // Database / source cylinder icon
    return `<ellipse cx="0" cy="-7" rx="11" ry="4.5" fill="none" stroke="${accent}" stroke-width="2"/><path d="M-11 -7 v14 c0 2.5 4.9 4.5 11 4.5 s11 -2 11 -4.5 v-14" fill="none" stroke="${accent}" stroke-width="2"/><path d="M-11 0 c0 2.5 4.9 4.5 11 4.5 s11 -2 11 -4.5" fill="none" stroke="${accent}" stroke-width="1.6" opacity="0.7"/>`;
  }
  if (/INGEST|ORCHESTRATE|LOOP|LOAD|PLAN|RUN|MOVE|BRANCH|PR CHECK|SHORTCUTS|COMMIT|NORMALIZE|CONNECT|NAVIGATE/.test(c)) {
    // Pipeline / gear-flow icon
    return `<circle cx="-8" cy="0" r="3.5" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="8" cy="-6" r="3.5" fill="none" stroke="${accent}" stroke-width="2"/><circle cx="8" cy="6" r="3.5" fill="none" stroke="${accent}" stroke-width="2"/><path d="M-4.5 -1 L4.5 -5 M-4.5 1 L4.5 5" stroke="${accent}" stroke-width="2" stroke-linecap="round"/>`;
  }
  if (/TRANSFORM|PROCESS|CLEAN|CURATE|JOIN|MODEL|MERGE|OPTIMIZE|TUNE|SHAPE|BUILD|ROUTE|VALIDATE|INSPECT|WINDOWS|ETL|PATTERNS|EVOLVE|HYGIENE|SCALE|STACK|UNIFY/.test(c)) {
    // Spark / transform bolt icon
    return `<polygon points="2,-12 -8,2 0,2 -2,12 8,-2 0,-2" fill="${accent}" opacity="0.9"/>`;
  }
  // Default: shield / check / analytics bar icon (DELIVER, SERVE, VERIFY, GOVERN, MONITOR, etc.)
  if (idx === 3) {
    return `<path d="M-10 10 v-7 M-3 10 v-12 M4 10 v-9 M11 10 v-17" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/><path d="M-12 10 h26" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>`;
  }
  return `<path d="M0 -12 L10 -8 v8 c0 6 -4.5 10 -10 12 c-5.5 -2 -10 -6 -10 -12 v-8 z" fill="none" stroke="${accent}" stroke-width="2"/><path d="M-4 0 l3 3 l5 -6" fill="none" stroke="${accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
}

export function buildProjectSvg(courseName, category, profile) {
  const theme = trackThemes[category] || trackThemes['Core Data Engineering'];
  const slug = projectImageSlug(courseName);
  const titleLines = wrapText(profile.projectTitle, 72, 2);
  const titleTextY = titleLines.length > 1 ? 66 : 74;
  const titleSvg = titleLines
    .map((ln, i) => `<text x="48" y="${titleTextY + i * 28}" fill="#f8fafc" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="24" font-weight="700" letter-spacing="-0.4">${xmlEsc(ln)}</text>`)
    .join('');

  const steps = (profile.projectSteps || []).slice(0, 4);
  const cardW = 248;
  const cardH = 176;
  const gap = 36;
  const startX = 48;
  const startY = 128;

  const cardsSvg = steps.map(([code, label, sub], i) => {
    const x = startX + i * (cardW + gap);
    const labelLines = wrapText(label, 20, 2);
    const subLines = wrapText(sub, 26, 2);
    const labelBaseY = 98;
    const subBaseY = labelLines.length > 1 ? 142 : 132;
    const stepColor = i % 2 === 0 ? theme.accent : theme.accent2;
    const arrow = i < steps.length - 1 ? `
      <g transform="translate(${x + cardW + 4}, ${startY + cardH / 2})">
        <line x1="0" y1="0" x2="${gap - 12}" y2="0" stroke="${theme.accent}" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="${gap - 14},-6 ${gap - 4},0 ${gap - 14},6" fill="${theme.accent}"/>
      </g>` : '';

    return `
      <g transform="translate(${x}, ${startY})">
        <rect width="${cardW}" height="${cardH}" rx="14" fill="${theme.card}" stroke="${theme.cardBorder}" stroke-width="1.5"/>
        <rect width="${cardW}" height="4" rx="2" fill="${stepColor}"/>
        <rect x="20" y="22" width="44" height="44" rx="11" fill="${theme.bg1}" stroke="${stepColor}" stroke-opacity="0.45" stroke-width="1.2"/>
        <g transform="translate(42, 44)">${stepIcon(code, i, stepColor)}</g>
        <text x="${cardW - 20}" y="38" text-anchor="end" fill="${stepColor}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11" font-weight="700" letter-spacing="1.4">STEP 0${i + 1}</text>
        <text x="${cardW - 20}" y="56" text-anchor="end" fill="#cbd5e1" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="10.5" font-weight="600" letter-spacing="0.9">${xmlEsc(code)}</text>
        ${labelLines.map((ln, li) => `<text x="20" y="${labelBaseY + li * 22}" fill="#ffffff" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="18" font-weight="700" letter-spacing="-0.2">${xmlEsc(ln)}</text>`).join('')}
        ${subLines.map((ln, si) => `<text x="20" y="${subBaseY + si * 17}" fill="#b7c6db" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="12.5">${xmlEsc(ln)}</text>`).join('')}
      </g>${arrow}`;
  }).join('');

  // Bottom monitoring/replay loop line + tool stack chips
  const tools = String(profile.tools || '').split('·').map(t => t.trim()).filter(Boolean).slice(0, 6);
  let chipX = 48;
  const chipY = 382;
  const chipsSvg = tools.map(tool => {
    const label = tool.length > 22 ? tool.slice(0, 21) + '…' : tool;
    const w = Math.max(76, Math.round(label.length * 7.2 + 24));
    if (chipX + w > 980) return '';
    const out = `<g transform="translate(${chipX}, ${chipY})"><rect width="${w}" height="28" rx="14" fill="${theme.pillBg}" stroke="${theme.cardBorder}" stroke-width="1"/><text x="${w / 2}" y="18" text-anchor="middle" fill="#e2e8f0" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11.5" font-weight="600">${xmlEsc(label)}</text></g>`;
    chipX += w + 8;
    return out;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 436" width="1200" height="436" role="img" aria-label="${xmlEsc(profile.projectTitle)} architecture and workflow diagram">
  <defs>
    <linearGradient id="bg-${slug}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${theme.bg1}"/>
      <stop offset="100%" stop-color="${theme.bg2}"/>
    </linearGradient>
    <radialGradient id="glow1-${slug}" cx="85%" cy="18%" r="42%">
      <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${theme.accent}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2-${slug}" cx="12%" cy="85%" r="36%">
      <stop offset="0%" stop-color="${theme.accent2}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${theme.accent2}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid-${slug}" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1" fill="#ffffff" opacity="0.06"/>
    </pattern>
  </defs>
  <rect width="1200" height="436" rx="18" fill="url(#bg-${slug})"/>
  <rect width="1200" height="436" rx="18" fill="url(#glow1-${slug})"/>
  <rect width="1200" height="436" rx="18" fill="url(#glow2-${slug})"/>
  <rect width="1200" height="436" rx="18" fill="url(#grid-${slug})"/>
  <rect x="0.75" y="0.75" width="1198.5" height="434.5" rx="17.25" fill="none" stroke="${theme.cardBorder}" stroke-opacity="0.6" stroke-width="1.5"/>

  <rect x="48" y="24" width="114" height="22" rx="11" fill="${theme.accent}" fill-opacity="0.16" stroke="${theme.accent}" stroke-opacity="0.45"/>
  <text x="105" y="39" text-anchor="middle" fill="${theme.accent}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="10.5" font-weight="700" letter-spacing="1.2">${xmlEsc(theme.tag)}</text>
  <text x="176" y="39" fill="#9fb2cc" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11.5" font-weight="600" letter-spacing="0.8">PROJECT ARCHITECTURE &amp; WORKFLOW</text>
  <text x="1152" y="39" text-anchor="end" fill="#cbd5e1" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11" font-weight="700" letter-spacing="1.2">SKILLKODER</text>

  ${titleSvg}
  ${cardsSvg}

  <path d="M ${startX + 3 * (cardW + gap) + cardW / 2} ${startY + cardH + 4} L ${startX + 3 * (cardW + gap) + cardW / 2} 336 Q ${startX + 3 * (cardW + gap) + cardW / 2} 348 ${startX + 3 * (cardW + gap) + cardW / 2 - 12} 348 L ${startX + cardW / 2 + 12} 348 Q ${startX + cardW / 2} 348 ${startX + cardW / 2} 336 L ${startX + cardW / 2} ${startY + cardH + 10}" fill="none" stroke="${theme.accent2}" stroke-opacity="0.65" stroke-width="1.8" stroke-dasharray="6 5"/>
  <polygon points="${startX + cardW / 2 - 5},${startY + cardH + 12} ${startX + cardW / 2},${startY + cardH + 2} ${startX + cardW / 2 + 5},${startY + cardH + 12}" fill="${theme.accent2}"/>
  <rect x="460" y="336" width="280" height="24" rx="12" fill="${theme.bg1}" stroke="${theme.accent2}" stroke-opacity="0.45"/>
  <text x="600" y="352" text-anchor="middle" fill="${theme.accent2}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="10.5" font-weight="700" letter-spacing="1">MONITOR · VALIDATE · SAFE REPLAY</text>

  ${chipsSvg}
  <text x="1152" y="401" text-anchor="end" fill="#9fb2cc" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11">${xmlEsc(courseName)}</text>
</svg>
`;
}

export function workflowSvgPath(courseName) {
  return `/assets/workflows/${projectImageSlug(courseName)}-workflow.svg`;
}

export function buildWorkflowSvg(courseName, category, profile) {
  const theme = trackThemes[category] || trackThemes['Core Data Engineering'];
  const slug = projectImageSlug(courseName);
  const tools = String(profile.tools || '').split('·').map(t => t.trim()).filter(Boolean);
  const stages = [
    ['01', 'PLAN', 'Connect & Scope', tools[0] || courseName, 'Inputs & RBAC'],
    ['02', 'INGEST', 'Build & Load', tools[1] || courseName, 'Incremental slice'],
    ['03', 'TRANSFORM', 'Clean & Quality', tools[2] || courseName, 'Schema + dedup'],
    ['04', 'HARDEN', 'Secure & Tune', tools[3] || 'Security & Tuning', 'Access + cost'],
    ['05', 'DELIVER', 'Monitor & Serve', tools[4] || 'Alerts & BI', 'SLA + replay']
  ];
  const cardW = 198;
  const gap = 28;
  const startX = 48;
  const startY = 104;
  const cardH = 180;

  const nodes = stages.map(([num, code, title, tool, sub], i) => {
    const x = startX + i * (cardW + gap);
    const barColor = i % 2 === 0 ? theme.accent : theme.accent2;
    const toolText = tool.length > 21 ? tool.slice(0, 20) + '…' : tool;
    const arrow = i < stages.length - 1 ? `
      <g transform="translate(${x + cardW + 4}, ${startY + cardH / 2})">
        <line x1="0" y1="0" x2="${gap - 10}" y2="0" stroke="${barColor}" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="${gap - 12},-5.5 ${gap - 3},0 ${gap - 12},5.5" fill="${barColor}"/>
      </g>` : '';
    return `<g transform="translate(${x}, ${startY})">
      <rect width="${cardW}" height="${cardH}" rx="14" fill="#ffffff" stroke="#d8e3f0" stroke-width="1.5"/>
      <rect width="${cardW}" height="5" rx="2.5" fill="${barColor}"/>
      <circle cx="30" cy="34" r="14" fill="${theme.bg1}"/>
      <text x="30" y="38.5" text-anchor="middle" fill="#ffffff" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11.5" font-weight="700">${num}</text>
      <text x="${cardW - 16}" y="38" text-anchor="end" fill="#475569" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="10" font-weight="700" letter-spacing="1">${code}</text>
      <text x="16" y="82" fill="#0f172a" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="16" font-weight="700" letter-spacing="-0.2">${xmlEsc(title)}</text>
      <rect x="16" y="100" width="${cardW - 32}" height="26" rx="6" fill="#f1f5f9"/>
      <text x="26" y="117" fill="#1e3a5f" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11" font-weight="600">${xmlEsc(toolText)}</text>
      <text x="16" y="154" fill="#64748b" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11.5">Output: ${xmlEsc(sub)}</text>
    </g>${arrow}`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 360" width="1200" height="360" role="img" aria-label="${xmlEsc(courseName)} end-to-end production workflow diagram">
  <rect width="1200" height="360" rx="18" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="48" y="24" width="120" height="22" rx="11" fill="${theme.bg1}"/>
  <text x="108" y="39" text-anchor="middle" fill="#ffffff" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="10" font-weight="700" letter-spacing="1.2">${xmlEsc(theme.tag)}</text>
  <text x="182" y="39" fill="#475569" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.8">END-TO-END PRODUCTION LIFECYCLE</text>
  <text x="1152" y="39" text-anchor="end" fill="#64748b" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11" font-weight="700" letter-spacing="1">SKILLKODER</text>
  <text x="48" y="76" fill="#0f172a" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="22" font-weight="700" letter-spacing="-0.4">${xmlEsc(courseName)} Production Workflow</text>
  ${nodes}
  <rect x="48" y="306" width="1104" height="32" rx="8" fill="${theme.bg1}"/>
  <text x="72" y="326" fill="${theme.accent}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11" font-weight="700" letter-spacing="0.9">CROSS-CUTTING GATES:</text>
  <text x="255" y="326" fill="#e2e8f0" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="11.5">Least-Privilege Security  ·  Git Version Control &amp; CI/CD  ·  Data Quality Checks  ·  Idempotent Safe Replay  ·  Cost Monitoring</text>
</svg>
`;
}

export function generateAllProjectDiagrams(rootDir, allCourses, courseProfiles) {
  const projDir = path.join(rootDir, 'assets', 'projects');
  const wfDir = path.join(rootDir, 'assets', 'workflows');
  fs.mkdirSync(projDir, { recursive: true });
  fs.mkdirSync(wfDir, { recursive: true });
  for (const c of allCourses) {
    const profile = courseProfiles[c.name];
    if (!profile) continue;
    fs.writeFileSync(path.join(projDir, `${projectImageSlug(c.name)}.svg`), buildProjectSvg(c.name, c.category, profile), 'utf8');
    fs.writeFileSync(path.join(wfDir, `${projectImageSlug(c.name)}-workflow.svg`), buildWorkflowSvg(c.name, c.category, profile), 'utf8');
  }
}

function stepExplanation(code, label, sub, idx, courseName, toolsList) {
  const toolHint = toolsList[idx] || toolsList[0] || courseName;
  const verbs = [
    `Prepare inputs, contracts and initial setup using ${toolHint} so downstream steps receive predictable data.`,
    `Execute the core ${courseName} ingestion, orchestration or modeling logic (${label}) with repeatable parameters.`,
    `Apply cleaning, transformation, optimization or security rules (${sub}) to keep outputs trustworthy and fast.`,
    `Validate results, capture logs/metrics and hand off reliable outputs ready for analytics, reviews or safe replay.`
  ];
  const outputs = [
    `Defined source / input schema & config (${sub})`,
    `Working intermediate stage (${label})`,
    `Verified, optimized artifact (${sub})`,
    `Documented runbook & production-ready output`
  ];
  return { detail: verbs[idx] || verbs[3], output: outputs[idx] || outputs[3] };
}

export function courseWorkflowSection(course, profile, esc) {
  const theme = trackThemes[course.category] || trackThemes['Core Data Engineering'];
  const toolsList = String(profile.tools || '').split('·').map(t => t.trim()).filter(Boolean);
  const stages = [
    ['01', 'Plan & Connect', `Define inputs, prerequisites and secure connections for ${course.name}.`, toolsList[0] || course.name],
    ['02', 'Ingest / Build', `Implement core workflows: ${profile.projectSteps?.[0]?.[1] || 'source setup'} → ${profile.projectSteps?.[1]?.[1] || 'core build'}.`, toolsList[1] || course.name],
    ['03', 'Transform & Quality', `Shape, deduplicate and test data patterns (${profile.projectSteps?.[2]?.[1] || 'core processing'}).`, toolsList[2] || course.name],
    ['04', 'Secure & Optimize', `Apply access control, tuning and cost checks before publishing outputs.`, toolsList[3] || 'Security & Tuning'],
    ['05', 'Monitor & Deliver', `Verify row counts, schedule runs, alert on errors and support downstream teams.`, toolsList[4] || 'Monitoring & Alerts']
  ];
  return `<section class="content-block workflow-section" id="workflow">
    <span class="eyebrow">${esc(theme.tag)} · END-TO-END WORKFLOW</span>
    <h2>How ${esc(course.name)} fits in a real production workflow</h2>
    <p>${esc(theme.workflowNote)}</p>
    <figure class="project-diagram-card workflow-diagram-card">
      <img class="workflow-svg-diagram" src="${esc(workflowSvgPath(course.name))}" alt="${esc(course.name)} 5-stage production lifecycle workflow diagram" width="1200" height="360" loading="lazy">
      <figcaption>Five-stage ${esc(course.name)} engineering workflow with cross-cutting security, Git CI/CD, data quality, replay and cost controls.</figcaption>
    </figure>
    <div class="workflow-track">
      ${stages.map(([num, title, desc, tool], i) => `${i ? '<span class="wf-arrow" aria-hidden="true">→</span>' : ''}<div class="wf-step"><div class="wf-step-head"><b>${num}</b><small>${esc(tool)}</small></div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>`).join('')}
    </div>
  </section>`;
}

export function courseProjectSection(course, profile, esc, extraHtml = '') {
  const toolsList = String(profile.tools || '').split('·').map(t => t.trim()).filter(Boolean);
  const svgUrl = projectSvgPath(course.name);
  const steps = (profile.projectSteps || []).slice(0, 4);

  return `<section class="content-block project-showcase" id="project">
    <span class="eyebrow">CAPSTONE PROJECT &amp; WORKFLOW</span>
    <h2>${esc(profile.projectTitle)}</h2>
    <p>${esc(profile.projectDesc)}</p>
    <figure class="project-diagram-card">
      <img class="project-svg-diagram" src="${esc(svgUrl)}" alt="${esc(profile.projectTitle)} step-by-step project workflow diagram" width="1200" height="436" loading="lazy">
      <figcaption>End-to-end project workflow for ${esc(course.name)} — showing data flow, key engineering stages, monitoring/replay loop and core tools.</figcaption>
    </figure>
    <h3>Step-by-step project workflow explanation</h3>
    <div class="project-walkthrough">
      ${steps.map(([code, label, sub], i) => {
        const exp = stepExplanation(code, label, sub, i, course.name, toolsList);
        return `<article class="pw-card"><div class="pw-head"><span>STEP 0${i + 1}</span><b>${esc(code)}</b></div><h4>${esc(label)}</h4><p>${esc(exp.detail)}</p><div class="pw-output"><strong>Deliverable:</strong> ${esc(exp.output)}</div></article>`;
      }).join('')}
    </div>
    <div class="project-deliverables">
      <div>
        <h3>Tools &amp; technologies covered</h3>
        <div class="tool-chips">${toolsList.map(t => `<span>${esc(t)}</span>`).join('')}</div>
      </div>
      <div>
        <h3>What you demonstrate in interviews</h3>
        <ul>
          <li>Clean source-to-target architecture for <strong>${esc(profile.projectTitle)}</strong></li>
          <li>Reproducible execution, validation checks and zero-duplicate replay handling</li>
          <li>Tradeoffs, cost/performance decisions and clear README documentation</li>
        </ul>
      </div>
    </div>
    ${extraHtml}
  </section>`;
}
