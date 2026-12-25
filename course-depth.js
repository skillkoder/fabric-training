import { azureDeDepth } from './courses-depth/azure-de.js';
import { fabricDeDepth } from './courses-depth/fabric-de.js';
import { bigDataDepth } from './courses-depth/big-data.js';
import { coreDeDepth } from './courses-depth/core-de.js';

export const courseDepthData = {
  ...azureDeDepth,
  ...fabricDeDepth,
  ...bigDataDepth,
  ...coreDeDepth
};

export function courseUseCasesSection(course, depth, esc) {
  if (!depth?.useCases?.length) return '';
  return `<section class="content-block depth-section" id="use-cases">
    <span class="eyebrow">REAL-WORLD APPLICATIONS</span>
    <h2>Where teams use ${esc(course.name)} in production</h2>
    <p>Modern data teams rarely learn tools in isolation. Below are four practical industry scenarios showing how ${esc(course.name)} solves real business, reliability and analytics challenges.</p>
    <div class="usecase-grid">
      ${depth.useCases.map(([domain, title, desc, impact]) => `<article class="usecase-card">
        <span class="uc-domain">${esc(domain)}</span>
        <h3>${esc(title)}</h3>
        <p>${esc(desc)}</p>
        <div class="uc-impact"><strong>Impact:</strong> ${esc(impact)}</div>
      </article>`).join('')}
    </div>
  </section>`;
}

export function courseConceptsSection(course, profile, depth, esc) {
  const rows = (profile.modules || []).slice(0, 8).map((mod, i) => [
    `0${i + 1}`,
    mod.title,
    (mod.topics || []).slice(0, 2).join(', '),
    mod.outcome
  ]);
  const snippet = depth?.codeSnippet;
  return `<section class="content-block depth-section" id="concepts">
    <span class="eyebrow">QUICK REFERENCE &amp; CODE</span>
    <h2>Core ${esc(course.name)} concepts cheat sheet</h2>
    <p>Use this scannable reference to connect every module in the ${esc(course.name)} learning path with the concrete skill and outcome it builds.</p>
    <div class="guide-table-wrap">
      <table>
        <thead><tr><th>#</th><th>Module focus</th><th>Key topics practiced</th><th>Practical outcome</th></tr></thead>
        <tbody>${rows.map(([n, t, k, o]) => `<tr><td><b>${n}</b></td><td><strong>${esc(t)}</strong></td><td>${esc(k)}</td><td>${esc(o)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    ${snippet ? `<div class="code-showcase">
      <div class="code-showcase-head"><span>${esc(snippet.lang.toUpperCase())}</span><b>${esc(snippet.title)}</b></div>
      <pre class="guide-code"><code>${esc(snippet.code)}</code></pre>
      <p class="code-note"><strong>Why this matters:</strong> ${esc(snippet.note)}</p>
    </div>` : ''}
  </section>`;
}

export function courseComparisonSection(course, depth, esc) {
  const cmp = depth?.comparison;
  if (!cmp) return '';
  return `<section class="content-block depth-section" id="comparison">
    <span class="eyebrow">ARCHITECTURE TRADEOFFS</span>
    <h2>${esc(cmp.title)}</h2>
    <p>Hiring managers and architects regularly test whether you know <em>when</em> to choose one pattern over another. Use this side-by-side comparison to guide real design decisions.</p>
    <div class="guide-table-wrap">
      <table>
        <thead><tr><th>Dimension</th><th>${esc(cmp.leftName)}</th><th>${esc(cmp.rightName)}</th></tr></thead>
        <tbody>${cmp.rows.map(r => r.length === 3
          ? `<tr><td><strong>${esc(r[0])}</strong></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`
          : `<tr><td><strong>${esc(r[0])}</strong></td><td colspan="2">${esc(r[1])}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="decision-note"><strong>Rule of thumb:</strong> ${esc(cmp.verdict)}</div>
  </section>`;
}

export function courseExtraProjectsBlock(course, profile, depth, esc) {
  if (!depth) return '';
  const slug = String(course.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const schemaRows = depth.schema || [];
  const extraProjects = depth.extraProjects || [];
  return `<div class="project-depth-wrap">
    ${schemaRows.length ? `<div class="project-subblock">
      <h3>Sample input schema &amp; data contract</h3>
      <p>Before writing ingestion or transformation code for <strong>${esc(profile.projectTitle)}</strong>, define explicit column types, keys and validation rules so bad upstream payloads are caught early.</p>
      <div class="guide-table-wrap">
        <table>
          <thead><tr><th>Column</th><th>Type / Constraint</th><th>Purpose in pipeline</th></tr></thead>
          <tbody>${schemaRows.map(([col, typ, purp]) => `<tr><td><code>${esc(col)}</code></td><td>${esc(typ)}</td><td>${esc(purp)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
    </div>` : ''}
    ${extraProjects.length ? `<div class="project-subblock">
      <span class="eyebrow">MORE ${esc(course.name.toUpperCase())} PROJECTS</span>
      <h3>Additional hands-on projects to strengthen your portfolio</h3>
      <p>Complement the main capstone above with these focused ${esc(course.name)} mini-projects — moving from core foundations to production hardening and interview-ready documentation.</p>
      <div class="extra-projects-grid">
        ${extraProjects.map((p, idx) => `<article class="xp-card">
          <div class="xp-head"><span>PROJECT 0${idx + 2}</span><b>${esc(p.level)}</b></div>
          <h4>${esc(p.title)}</h4>
          <p class="xp-stack"><strong>Stack:</strong> ${esc(p.stack)}</p>
          <p class="xp-flow"><strong>Workflow:</strong> ${esc(p.flow)}</p>
          <p><strong>Key challenge:</strong> ${esc(p.challenge)}</p>
          <p class="xp-outcome"><strong>Expected outcome:</strong> ${esc(p.outcome)}</p>
        </article>`).join('')}
      </div>
    </div>` : ''}
    <div class="project-repo-card">
      <div>
        <span class="eyebrow">GITHUB PORTFOLIO TEMPLATE</span>
        <h3>Recommended repository structure</h3>
        <p>Hiring managers scan structure, reproducibility and documentation before reading every line of code. Organize your ${esc(course.name)} project cleanly:</p>
        <ul>
          <li>Include a clear <strong>README.md</strong> with architecture diagram, setup steps and verification screenshots.</li>
          <li>Store tiny synthetic sample datasets only — never commit real company data or secrets.</li>
          <li>Add automated tests or reconciliation SQL proving totals match after a replay.</li>
        </ul>
      </div>
      <pre class="guide-code repo-tree"><code>${esc(slug)}-project/
├── README.md              # Architecture, workflow &amp; screenshots
├── docs/
│   └── runbook.md         # Replay steps &amp; SLA checks
├── src/                   # Modular pipeline / SQL / notebook code
├── tests/                 # Validation &amp; unit test assertions
├── config/
│   └── .env.example       # Safe placeholder config (no secrets)
├── sample_data/           # Small synthetic input files
└── .gitignore             # Blocks .env, caches &amp; large binaries</code></pre>
    </div>
  </div>`;
}

export function courseBestPracticesSection(course, depth, esc) {
  if (!depth?.mistakes?.length) return '';
  return `<section class="content-block depth-section" id="best-practices">
    <span class="eyebrow">PRODUCTION READINESS</span>
    <h2>Common ${esc(course.name)} mistakes vs best practices</h2>
    <p>Knowing what breaks in real environments saves hours of debugging. Review these six common anti-patterns alongside the production habits that prevent them.</p>
    <div class="mistakes-grid">
      ${depth.mistakes.map(([bad, good]) => `<article class="mistake-card">
        <div class="m-bad"><span>AVOID</span><p>${esc(bad)}</p></div>
        <div class="m-good"><span>DO INSTEAD</span><p>${esc(good)}</p></div>
      </article>`).join('')}
    </div>
  </section>`;
}

export function courseCareerSection(course, depth, esc) {
  const roles = depth?.roles || ['Data Engineer', 'Cloud Data Engineer', 'Analytics Engineer'];
  const steps = [
    ['01', 'Foundations', 'Build comfort with core syntax, schemas, files and clean version control habits.'],
    ['02', 'Guided Builder', 'Complete hands-on labs, repeatable transforms and small validated sample datasets.'],
    ['03', 'Production Thinker', 'Add monitoring, idempotent reruns, security controls and clear runbook documentation.'],
    ['04', 'Interview Ready', 'Walk through architecture tradeoffs, tuning decisions and end-to-end portfolio projects confidently.']
  ];
  return `<section class="content-block depth-section" id="career">
    <span class="eyebrow">CAREER PATH &amp; ROLES</span>
    <h2>Roles that use ${esc(course.name)} every day</h2>
    <p>Practical ${esc(course.name)} skills support a range of data engineering and analytics roles. Outcomes depend on your prior experience, project depth, interview preparation and employer requirements — this page makes no guaranteed placement or salary claims.</p>
    <div class="role-pills">${roles.map(r => `<span>${esc(r)}</span>`).join('')}</div>
    <div class="career-steps">
      ${steps.map(([n, t, d]) => `<article><b>${n}</b><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}
    </div>
  </section>`;
}

export function courseInterviewPrepSection(course, depth, esc) {
  if (!depth?.interviewQas?.length) return '';
  return `<section class="content-block depth-section" id="interview-prep">
    <span class="eyebrow">INTERVIEW PREPARATION</span>
    <h2>Top ${esc(course.name)} interview questions &amp; answers</h2>
    <p>Practice explaining core concepts clearly in your own words, backed by examples from your hands-on labs and capstone projects.</p>
    <div class="faq-list interview-qa-list">
      ${depth.interviewQas.map(([q, ans], i) => `<details open><summary><b>Q${i + 1}.</b> ${esc(q)}<span>+</span></summary><p>${esc(ans)}</p></details>`).join('')}
    </div>
  </section>`;
}

export function courseStudyPlanSection(course, profile, esc) {
  const modules = (profile.modules || []).slice(0, 8);
  if (!modules.length) return '';
  return `<section class="content-block depth-section" id="study-plan">
    <span class="eyebrow">SUGGESTED PRACTICE ROADMAP</span>
    <h2>8-week ${esc(course.name)} learning &amp; project schedule</h2>
    <p>Pace depends on your batch schedule and daily practice time. This week-by-week blueprint maps each module directly to a hands-on lab and measurable milestone.</p>
    <div class="guide-table-wrap">
      <table>
        <thead><tr><th>Week</th><th>Focus area</th><th>Hands-on lab milestone</th><th>Checkpoint</th></tr></thead>
        <tbody>${modules.map((m, i) => `<tr><td><b>Week ${i + 1}</b></td><td><strong>${esc(m.title)}</strong></td><td>${esc(m.lab || 'Complete guided lab and verify output')}</td><td>${esc(m.outcome || 'Module verified')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="decision-note"><strong>Pro tip:</strong> Keep a clean study journal in GitHub noting every error you hit, how you diagnosed it and the exact fix — real troubleshooting stories stand out sharply in interviews.</div>
  </section>`;
}

const labGuides = {
  'Azure Data Engineering': [
    ['Account & subscription', 'Create a free/trial Azure subscription or dedicated lab resource group so every practice service stays isolated and easy to clean up.'],
    ['Core tools to install', 'Install VS Code, Git, Python 3.11+, Azure CLI and Storage Explorer locally; use browser-based ADF Studio and Databricks Community/trial workspaces.'],
    ['Sample datasets', 'Use small synthetic CSV/JSON/Parquet order tables (5k–50k rows) to test joins, watermarks and failure recovery cheaply before scaling volume.'],
    ['Cost & security hygiene', 'Set budget alerts on day one, enable cluster auto-termination (15 min), pause idle dedicated pools and never commit account keys or `.env` files to Git.']
  ],
  'Microsoft Fabric Data Engineering': [
    ['Workspace & trial setup', 'Activate a Microsoft Fabric trial capacity (or organization sandbox) and create separate Dev and Test workspaces for clean lifecycle practice.'],
    ['Core tools to install', 'Use the browser-based Fabric portal alongside VS Code, Git, Python and OneLake File Explorer (Windows) to browse lakehouse folders locally.'],
    ['Sample datasets', 'Upload small structured CSV/Parquet sales and clickstream samples into `Files/raw/` so pipelines, Spark notebooks and KQL tests finish quickly.'],
    ['Cost & security hygiene', 'Monitor Capacity Metrics regularly, switch straight table copies to Copy Activity instead of Dataflows Gen2, and test least-privilege Viewer vs Contributor roles.']
  ],
  'Big Data Engineering': [
    ['Compute environment', 'Practice locally using Python 3.11+ with PySpark (`pip install pyspark delta-spark`) or run notebooks inside Databricks Free/Community or Fabric trial workspaces.'],
    ['Core tools to install', 'Install VS Code (Python + Jupyter extensions), Java 11/17 (required locally by Spark), Git and `pytest` for local unit testing of DataFrame functions.'],
    ['Sample datasets', 'Generate deterministic synthetic datasets with intentional NULLs, duplicates, late timestamps and hot skewed keys so tuning improvements are measurable.'],
    ['Cost & security hygiene', 'Bookmark the Spark UI (`localhost:4040` locally) to inspect DAGs, partitions and shuffle bytes; avoid `.collect()` on large tables and terminate cloud clusters promptly.']
  ],
  'Core Data Engineering': [
    ['Local practice setup', 'Set up a clean project folder with Python 3.11+ virtual environment (`venv`), Git, VS Code and a lightweight SQL engine (SQLite, DuckDB or PostgreSQL/Docker).'],
    ['Core tools to install', 'Install `sqlfluff`/`ruff` linters, `pytest`, `pandas`, `pyarrow` and WSL/Git Bash on Windows so Linux commands and shell scripts run accurately.'],
    ['Sample datasets', 'Build 3–5 related relational tables (customers, orders, order_items, products, payments) with intentional orphan keys and ties to practice real reconciliation.'],
    ['Cost & security hygiene', 'Add `.gitignore` before your first commit, keep placeholder configs in `.env.example`, and test destructive scripts or cleanup loops strictly with dry-run prints first.']
  ]
};

export function courseLabSetupSection(course, profile, esc) {
  const steps = labGuides[course.category] || labGuides['Core Data Engineering'];
  return `<section class="content-block depth-section" id="lab-setup">
    <span class="eyebrow">HANDS-ON LAB ENVIRONMENT</span>
    <h2>How to set up your ${esc(course.name)} practice lab safely</h2>
    <p>Consistent hands-on practice turns theory into interview-ready engineering habits. Follow this four-step setup guide to practice ${esc(course.name)} safely without wasting cloud credits or risking messy configs.</p>
    <div class="usecase-grid">
      ${steps.map(([title, desc], i) => `<article class="usecase-card"><span class="uc-domain">LAB STEP 0${i + 1}</span><h3>${esc(title)}</h3><p>${esc(desc)}</p></article>`).join('')}
    </div>
    <div class="decision-note"><strong>Cleanup habit:</strong> At the end of every study session, stop running compute, verify no large scratch files remain and push clean code commits (without data dumps or secrets) to your Git repository.</div>
  </section>`;
}

export function courseReadinessChecklistSection(course, profile, esc) {
  const toolsList = String(profile.tools || '').split('·').map(t => t.trim()).filter(Boolean);
  const rows = [
    ['Security & access', `No plaintext passwords or keys in ${course.name} code`, 'Prevents credential leaks across shared Git repos', 'Use Managed Identity, Key Vault, OIDC or `.env`'],
    ['Schema & quality', 'Explicit types, NULL handling & primary-key uniqueness checks', 'Catches silent upstream drift before Gold reporting', 'Quarantine malformed rows with error reasons'],
    ['Idempotency & replay', 'Safe re-execution across duplicate or retried runs', 'Protects financial KPIs from double counting', 'Watermark slices + MERGE or deterministic overwrite'],
    ['Performance & cost', `Right-sized partitions & compute for ${toolsList[0] || course.name}`, 'Avoids slow scans, skew and idle cloud spend', 'Check query/Spark plans, file sizes & auto-stop'],
    ['Observability & alerts', 'Structured logs capturing run ID, row counts & error context', 'Cuts incident debugging and SLA recovery time', 'Wire On-Failure alerts + minimum-row gates'],
    ['Git & documentation', 'Clean README, architecture blueprint & replay runbook', 'Lets teammates and interviewers run your build', 'Short PR branches, `.gitignore` & setup guide']
  ];
  return `<section class="content-block depth-section" id="checklist">
    <span class="eyebrow">PRODUCTION QUALITY GATE</span>
    <h2>${esc(course.name)} production readiness checklist</h2>
    <p>Before calling any ${esc(course.name)} pipeline or capstone project finished, verify it against these six engineering checks used on real production data teams.</p>
    <div class="guide-table-wrap">
      <table>
        <thead><tr><th>Area</th><th>What to verify</th><th>Why it matters</th><th>Practical check</th></tr></thead>
        <tbody>${rows.map(([a, b, c, d]) => `<tr><td><strong>${esc(a)}</strong></td><td>${esc(b)}</td><td>${esc(c)}</td><td>${esc(d)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </section>`;
}

export function courseGlossarySection(course, profile, depth, esc) {
  const tools = String(profile.tools || '').split('·').map(t => t.trim()).filter(Boolean);
  const mods = (profile.modules || []);
  const items = [
    [course.name, `Core discipline covered across this path: ${profile.answer}`],
    [tools[0] || 'Primary Engine', `Primary tool or component used hands-on in this course to build, execute and verify ${course.name} workflows.`],
    ['Medallion / Staged Layers', 'Organizing data progressively from raw immutable landing (Bronze/staging) to cleaned trusted records (Silver) and business-ready KPIs (Gold).'],
    ['Idempotency', 'Ensuring repeated runs of the exact same job or date slice produce identical final totals with zero duplicate records.'],
    ['Watermark', 'A tracked timestamp, version or slice boundary marking the latest data successfully loaded so subsequent runs pull only changes.'],
    ['Schema Enforcement', 'Validating incoming column names and data types automatically before writing so silent drift cannot corrupt downstream analytics.'],
    ['Data Reconciliation', 'Comparing source vs target row counts, key uniqueness and metric sums after processing to prove correctness beyond green job status.'],
    [mods[mods.length - 1]?.title || 'Capstone Delivery', `Final applied milestone demonstrating end-to-end architecture, troubleshooting notes and interview readiness for ${course.name}.`]
  ];
  return `<section class="content-block depth-section" id="glossary">
    <span class="eyebrow">KEY TERMS &amp; DEFINITIONS</span>
    <h2>${esc(course.name)} glossary for quick revision</h2>
    <p>Review these foundational terms before labs, certification checks or technical interviews so you can explain pipeline decisions accurately and concisely.</p>
    <div class="glossary-grid">
      ${items.map(([term, def]) => `<article class="glossary-card"><h3>${esc(term)}</h3><p>${esc(def)}</p></article>`).join('')}
    </div>
  </section>`;
}

export function courseStackFitSection(course, profile, esc, contactPhone) {
  const related = (profile.related || []).slice(0, 4);
  const rows = [
    ['Upstream inputs', 'Operational databases (SQL/OLTP), SaaS REST APIs, event streams, CSV/JSON/Parquet drops and legacy ETL outputs'],
    [`Role of ${course.name}`, profile.answer],
    ['Downstream consumers', 'Curated data warehouses, Lakehouse Gold tables, BI dashboards (Power BI/Direct Lake), SQL analysts and ML workflows'],
    ['Complementary skills', related.length ? related.join(', ') : 'SQL, Python, Git, CI/CD, cloud storage and monitoring']
  ];
  return `<section class="content-block depth-section" id="stack-fit">
    <span class="eyebrow">END-TO-END STACK &amp; TRAINING SUPPORT</span>
    <h2>How ${esc(course.name)} connects to the full stack &amp; how training works</h2>
    <p>Data engineering roles combine multiple connected layers. Here is where ${esc(course.name)} sits in a typical architecture — plus what to expect when you book a free demo session with SkillKoder.</p>
    <div class="guide-table-wrap">
      <table>
        <thead><tr><th>Layer</th><th>Details</th></tr></thead>
        <tbody>${rows.map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="usecase-grid">
      <article class="usecase-card"><span class="uc-domain">FREE DEMO SESSION</span><h3>What happens when you enquire</h3><p>Speak directly with the training team to review prerequisites for your background, walk through the module roadmap, preview a sample project workflow and ask about upcoming weekday or weekend batch timings.</p></article>
      <article class="usecase-card"><span class="uc-domain">DELIVERY &amp; FEES</span><h3>Transparent schedules &amp; batches</h3><p>Choose between live online instructor-led batches (IST, across India) or enquire about Amberpet, Hyderabad classroom availability. Call or WhatsApp ${esc(contactPhone)} to confirm current batch dates, duration and fee details.</p></article>
    </div>
  </section>`;
}
