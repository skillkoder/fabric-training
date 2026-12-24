// Unique course profiles and 8-module syllabi for Microsoft Fabric Data Engineering (9 courses).
const m = (title, overview, topics, lab, outcome) => ({ title, overview, topics, lab, outcome });

export const fabricDeCourses = {
  'Microsoft Fabric Fundamentals': {
    summary: 'Get a crystal-clear foundation in Microsoft Fabric’s unified SaaS analytics platform. Understand workspaces, capacity units, OneLake, shortcuts, Lakehouse vs Warehouse, Data Factory pipelines, notebooks, Real-Time Intelligence, Direct Lake and how all roles collaborate on one governed data foundation.',
    who: 'Beginners to Microsoft Fabric, SQL/BI analysts, Azure data engineers migrating to Fabric, tech leads and DP-700 candidates starting from zero.',
    prereqs: 'Basic familiarity with data tables, files and analytics concepts. No prior cloud administration experience required.',
    outcomes: [
      'Explain how OneLake unites ingestion, engineering, warehousing, streaming and BI workloads',
      'Organize workspaces, roles, domains and capacity safely for multi-team collaboration',
      'Choose accurately between Lakehouse, Warehouse, Dataflow Gen2, Pipelines and Eventhouse',
      'Build a simple end-to-end sample workflow from raw file upload to SQL query and model'
    ],
    projectTitle: 'First End-to-End Microsoft Fabric Workspace Walkthrough',
    projectDesc: 'Create a structured Fabric workspace map, load sample CSV data into a Lakehouse, run a lightweight transformation, query the curated Delta table via the SQL analytics endpoint and document governance and capacity rules.',
    projectSteps: [['WORKSPACE', 'Setup & Roles', 'Domains & access'], ['ONELAKE', 'Files & Shortcuts', 'Unified storage'], ['BUILD', 'Pipeline + Table', 'Delta curation'], ['EXPLORE', 'SQL Endpoint', 'Analytics ready']],
    tools: 'Microsoft Fabric · OneLake · Workspaces · Shortcuts · Lakehouse · Warehouse · Data Factory · Notebooks · Eventhouse · Capacity Metrics',
    metaDescHyd: 'Microsoft Fabric Fundamentals training in Hyderabad: OneLake, workspaces, Lakehouse vs Warehouse, pipelines, notebooks & DP-700 starting path.',
    metaDescOnline: 'Live online Microsoft Fabric Fundamentals course across India. Understand OneLake, capacities, workloads, shortcuts & core Fabric patterns fast.',
    answer: 'Microsoft Fabric Fundamentals introduces workspaces, OneLake, core workloads and architecture choices before you specialize in engineering or DP-700.',
    related: ['Microsoft Fabric Data Engineering', 'OneLake', 'Fabric Lakehouse', 'DP-700 Certification Preparation'],
    extraFaqs: [
      ['Is Microsoft Fabric only for Power BI developers?', 'No — Fabric includes full PySpark notebooks, Delta lakehouses, T-SQL warehouses, orchestration pipelines and streaming KQL Eventhouses alongside Power BI.'],
      ['Do I need Azure Data Engineering experience before learning Fabric?', 'No. Fabric packages workloads as SaaS inside one portal, making fundamentals approachable even for SQL analysts and beginners.'],
      ['Which course should I take after Fundamentals?', 'Engineers should proceed to Microsoft Fabric Data Engineering, Fabric Lakehouse and DP-700 Certification Preparation.']
    ],
    modules: [
      m('Why Microsoft Fabric exists (SaaS vs PaaS)', 'Compare classic fragmented analytics stacks with Fabric’s unified SaaS operating model.', ['Unified experience overview', 'Core Fabric workloads map', 'SaaS vs Azure PaaS tradeoffs', 'Capacity (F-SKU / Trial) concepts'], 'Map an existing multi-tool stack onto equivalent Fabric items.', 'You can explain Fabric clearly to engineers and stakeholders.'),
      m('Workspaces, domains, roles & governance', 'Organize items safely for individuals, project teams and enterprise departments.', ['Admin, Member, Contributor & Viewer', 'Domains & workspace naming', 'Dev / Test / Prod separation', 'Sensitivity labels & endorsement'], 'Design a workspace and role matrix for a 3-team analytics project.', 'You can structure clean, governed Fabric environments.'),
      m('OneLake & shortcut fundamentals', 'Explore Microsoft’s single logical data lake and zero-copy external referencing.', ['OneLake hierarchy & Explorer', 'Files vs Tables paths', 'OneLake shortcuts (ADLS/S3/OneLake)', 'Copy vs shortcut decision rules'], 'Decide when to shortcut vs physically copy five sample sources.', 'You can eliminate unnecessary data duplication across teams.'),
      m('Data Factory: Pipelines & Dataflows Gen2', 'Choose the right low-code movement and preparation option inside Fabric.', ['Copy Activity & connections', 'Orchestration pipeline basics', 'Dataflows Gen2 visual shaping', 'Scheduling & monitoring runs'], 'Outline an ingestion flow moving sample files into a Lakehouse.', 'You can distinguish Pipelines from Dataflows Gen2 accurately.'),
      m('Data Engineering: Lakehouse & Notebooks', 'See how Spark notebooks and open Delta Parquet tables power engineering workflows.', ['Lakehouse Files vs Tables', 'Notebook & Spark SQL intro', 'Bronze/Silver/Gold concept', 'SQL analytics endpoint role'], 'Trace a sample CSV from raw Files/ through a curated Gold table.', 'You can navigate Fabric’s core engineering workflow.'),
      m('Data Warehouse & Real-Time Intelligence', 'Understand SQL-first warehousing and live event analytics inside Fabric.', ['Warehouse full T-SQL vs Lakehouse', 'Eventstream ingestion concept', 'Eventhouse & KQL overview', 'Matching workload to latency'], 'Match 6 business requests to Lakehouse, Warehouse or Eventhouse.', 'You can pick the right Fabric storage engine every time.'),
      m('Direct Lake & downstream consumption', 'Connect curated Delta tables directly to analytics and reporting with minimal duplication.', ['Import vs DirectQuery vs Direct Lake', 'Semantic model basics', 'Open Delta interoperability', 'Data refresh expectations'], 'Compare latency and refresh tradeoffs across serving modes.', 'You can explain how engineering outputs reach consumers cleanly.'),
      m('Capstone: Fabric roadmap & DP-700 orientation', 'Turn fundamentals into a concrete study plan and next-course decision.', ['End-to-end starter blueprint', 'Capacity & cost awareness', 'Git integration preview', 'DP-700 domain overview'], 'Present a workspace design and personal next-step learning roadmap.', 'You are ready to dive into Fabric Data Engineering or DP-700.')
    ]
  },

  'Microsoft Fabric Data Engineering': {
    summary: 'Build production-shaped data engineering solutions inside Microsoft Fabric. Master OneLake architecture, medallion Lakehouse engineering, PySpark notebooks, Delta MERGE upserts, Fabric Data Factory orchestration, T-SQL warehouses, Git lifecycle, security, monitoring and DP-700 readiness.',
    who: 'Azure Data Engineers adding Fabric, SQL/ETL developers, Python/Spark engineers and professionals targeting Fabric Data Engineer roles and DP-700.',
    prereqs: 'Working knowledge of SQL (joins, aggregations, windows). Basic Python familiarity helps with PySpark notebook modules.',
    outcomes: [
      'Architect full Bronze/Silver/Gold medallion workflows inside Fabric Lakehouses and OneLake',
      'Combine parameterized Fabric Data Factory pipelines with PySpark notebooks and Delta MERGE',
      'Implement Git integration, deployment pipelines, workspace security and OneLake access rules',
      'Monitor Spark jobs, compact Delta tables and optimize shared Fabric capacity usage'
    ],
    projectTitle: 'Governed End-to-End Fabric Medallion Data Platform',
    projectDesc: 'Orchestrate incremental ingestion with Fabric Data Factory into Bronze, clean/deduplicate with PySpark Delta MERGE into Silver, expose Gold star-schema tables via SQL/Warehouse, wire quality checks, Git lifecycle notes and monitoring diagnostics.',
    projectSteps: [['INGEST', 'Fabric DF', 'Pipelines + shortcuts'], ['BRONZE', 'OneLake', 'Immutable raw zone'], ['SILVER/GOLD', 'PySpark + Delta', 'Clean & star schema'], ['OPERATE', 'Git & Monitor', 'Capacity + alerts']],
    tools: 'Microsoft Fabric · OneLake · Lakehouse · PySpark · Spark SQL · Delta Lake · Fabric Data Factory · Data Warehouse · Git Integration · Monitoring Hub · DP-700',
    metaDescHyd: 'Microsoft Fabric Data Engineering training in Hyderabad: OneLake, Lakehouse, PySpark, Delta MERGE, pipelines, Git CI/CD & DP-700 labs.',
    metaDescOnline: 'Live online Microsoft Fabric Data Engineering course across India. Build medallion pipelines with OneLake, notebooks, PySpark & DP-700 prep.',
    answer: 'Microsoft Fabric Data Engineering training builds hands-on skills across ingestion, PySpark transformation, Delta lakehouses, governance and optimization.',
    related: ['Fabric Lakehouse', 'Microsoft Fabric Data Factory', 'OneLake', 'DP-700 Certification Preparation'],
    extraFaqs: [
      ['How is this different from Microsoft Fabric Fundamentals?', 'Fundamentals gives a broad orientation across all workloads. Data Engineering goes deep into PySpark notebooks, incremental Delta merges, metadata-driven pipelines, Git CI/CD, security and Spark optimization.'],
      ['Does this prepare me for DP-700?', 'Yes — it covers the core engineering workflows tested in DP-700. Pair it with DP-700 Certification Preparation and the official Microsoft Learn study guide.'],
      ['Can I integrate Azure Databricks/ADLS with Fabric?', 'Yes — we show hybrid patterns using OneLake shortcuts to reference ADLS Gen2 Delta tables cleanly without copying.']
    ],
    modules: [
      m('Fabric DE architecture & workspace setup', 'Design multi-environment workspaces aligned with governance and team ownership.', ['Engineering workspace topology', 'OneLake paths & naming rules', 'Capacity unit (CU) fundamentals', 'Data contracts & SLAs'], 'Configure Dev/Test/Prod workspace blueprint with ownership tags.', 'You can structure enterprise-ready Fabric engineering projects.'),
      m('OneLake shortcuts, security & data access', 'Share governed data across workspaces and clouds without fragile duplicate copies.', ['Internal & external shortcuts', 'Workspace roles vs OneLake access', 'RLS/CLS via SQL endpoint', 'PII handling & labeling'], 'Compare copy vs shortcut cost and permission flow for shared tables.', 'You can govern OneLake data securely across teams.'),
      m('Ingestion & orchestration with Fabric Data Factory', 'Automate parameterized multi-table loads and call downstream notebooks cleanly.', ['Metadata-driven pipelines', 'Copy Activity & connections', 'Watermarks & incremental logic', 'Notebook & ForEach orchestration'], 'Design a looping pipeline loading sample tables with watermark updates.', 'You can build reusable ingestion pipelines inside Fabric.'),
      m('Lakehouse engineering with PySpark notebooks', 'Transform raw landing files into reliable typed Delta tables at scale.', ['Explicit schemas & bad-row handling', 'Window deduplication patterns', 'Built-in Spark functions vs UDFs', 'Modular reusable notebook helpers'], 'Write a clean Bronze→Silver PySpark notebook with validation checks.', 'You can engineer maintainable Spark transformations in Fabric.'),
      m('Delta tables, ACID merges & medallion layers', 'Make pipeline reruns safe and preserve history for audit and reprocessing.', ['Delta transaction log internals', 'Idempotent MERGE upserts', 'Schema evolution tradeoffs', 'Gold aggregations & star schemas'], 'Rerun the same input batch twice and confirm zero duplicates.', 'You can guarantee correctness across incremental Lakehouse loads.'),
      m('Fabric Warehouse, T-SQL & Direct Lake serving', 'Expose curated Gold data to SQL analysts and fast semantic models.', ['Lakehouse endpoint vs Warehouse', 'T-SQL dimensional loads', 'Direct Lake readiness rules', 'Cross-database querying'], 'Build a curated Gold star schema serving analytical SQL queries.', 'You can bridge engineering layers smoothly to BI consumers.'),
      m('Git integration, CI/CD & monitoring', 'Operate pipelines reliably with version control, deployment pipelines and observability.', ['Git sync & branching flow', 'Deployment pipelines & rules', 'Monitoring Hub & Spark UI', 'Delta OPTIMIZE, V-Order & VACUUM'], 'Triage a simulated failed run and inspect small-file metrics.', 'You can manage and optimize Fabric engineering workloads.'),
      m('Capstone: governed Fabric DE solution', 'Deliver a documented end-to-end project ready for portfolio and DP-700 interviews.', ['Full ingestion → Gold pipeline', 'Data quality audit log', 'Security & lifecycle summary', 'Performance tuning evidence'], 'Present architecture, rerun safety test and capacity awareness notes.', 'You can demonstrate complete Fabric Data Engineering ownership.')
    ]
  },

  'Microsoft Fabric Data Factory': {
    summary: 'Master low-code data movement, orchestration and transformation inside Microsoft Fabric Data Factory. Learn Copy Activity, parameterized pipelines, Dataflows Gen2, connections/gateways, dynamic loops, scheduling, monitoring and when to choose Fabric DF vs classic Azure Data Factory.',
    who: 'ADF developers adopting Fabric, Power Query/BI developers automating ingestion, ETL engineers and DP-700 candidates.',
    prereqs: 'Basic familiarity with databases, CSV/Excel/JSON files and tabular transformations. Prior ADF experience helps but is not required.',
    outcomes: [
      'Build reusable, parameterized Fabric data pipelines connecting cloud and on-prem sources',
      'Compare Copy Activity, Dataflows Gen2 and Notebooks to pick the fastest maintainable tool',
      'Implement incremental watermark loads, retries, alerts and failure recovery paths',
      'Map classic Azure Data Factory patterns cleanly into Microsoft Fabric Data Factory'
    ],
    projectTitle: 'Automated Fabric Ingestion & Orchestration Hub',
    projectDesc: 'Build a reusable Fabric Data Factory pipeline using a configuration table to load incremental slices into a Lakehouse, trigger a transformation step, record status counts and notify on failure.',
    projectSteps: [['CONNECT', 'Gateways & Auth', 'Sources & OneLake'], ['LOOP', 'Metadata Config', 'Lookup + ForEach'], ['SHAPE', 'Copy / Gen2', 'Bronze landing'], ['MONITOR', 'Schedules', 'Alerts & replay']],
    tools: 'Fabric Data Factory · Copy Activity · Dataflows Gen2 · Connections · On-Premises Gateway · Parameters · Triggers · Monitoring Hub · OneLake',
    metaDescHyd: 'Microsoft Fabric Data Factory training in Hyderabad: data pipelines, Dataflows Gen2, Copy Activity, orchestration, gateways & monitoring labs.',
    metaDescOnline: 'Live online Microsoft Fabric Data Factory course across India. Master Copy Activity, Dataflows Gen2, dynamic loops, schedules & ADF comparisons.',
    answer: 'Fabric Data Factory training teaches modern low-code data movement, orchestration and Dataflows Gen2 preparation inside Microsoft Fabric.',
    related: ['Fabric Data Pipelines', 'Azure Data Factory', 'Microsoft Fabric Data Engineering', 'OneLake'],
    extraFaqs: [
      ['What is the difference between Azure Data Factory and Fabric Data Factory?', 'Both use familiar pipelines, copy activities, parameters and orchestration. ADF sits inside standalone Azure subscriptions with linked services/datasets; Fabric DF runs inside SaaS workspaces with unified connections and OneLake destinations.'],
      ['When should I use Dataflows Gen2 vs a Copy Activity?', 'Use Copy Activity for fast bulk movement with minimal shaping; use Dataflows Gen2 when you need visual Power Query-style transformations before landing in a Lakehouse or Warehouse.'],
      ['Does Fabric Data Factory support on-premises sources?', 'Yes — via the On-Premises Data Gateway (or VNet data gateway where applicable) configured through Manage connections and gateways.']
    ],
    modules: [
      m('Fabric Data Factory overview vs Azure Data Factory', 'Translate classic integration concepts cleanly into Fabric’s workspace experience.', ['Connections vs linked services', 'Pipelines vs Dataflows Gen2', 'Fast copy & staging concepts', 'When to delegate to Notebooks'], 'Map an existing ADF pipeline onto Fabric Data Factory equivalents.', 'You can choose the right Fabric integration tool immediately.'),
      m('Connections, credentials & data gateways', 'Connect cloud APIs, SQL databases, lakes and private on-prem sources securely.', ['OAuth, service principal & workspace auth', 'On-Premises Data Gateway role', 'VNet gateway overview', 'Sharing connections safely'], 'Plan a connection inventory separating Dev and Prod credentials.', 'You can wire reliable, secure data connectivity.'),
      m('Copy Activity & Lakehouse / Warehouse destinations', 'Move high-volume tables and files into OneLake using optimal settings.', ['Lakehouse Files vs Table loads', 'Schema & column mapping', 'Staging & throughput tuning', 'Handling dirty or missing columns'], 'Ingest multi-format sample data into Bronze Lakehouse tables.', 'You can build accurate, fast copy operations.'),
      m('Dataflows Gen2 for low-code transformation', 'Build maintainable Power Query-style prep flows targeting Lakehouse or Warehouse.', ['Query steps & type discipline', 'Merge, append & column profiling', 'Output destinations & refresh modes', 'Reusable parameters'], 'Create a Dataflow Gen2 cleaning lookup reference tables into Silver.', 'You can deliver clean low-code prep without brittle scripts.'),
      m('Parameters, Lookup, ForEach & metadata-driven loops', 'Replace copy-pasted pipelines with one dynamic orchestration pattern.', ['Pipeline parameters & expressions', 'Lookup & ForEach patterns', 'Child pipeline modularity', 'Branching with If / Switch'], 'Orchestrate ingestion across multiple tables from a single config list.', 'You can scale pipelines cleanly as new sources arrive.'),
      m('Incremental loading, watermarks & scheduling', 'Extract only new or updated rows and schedule runs predictably.', ['Watermark query design', 'Upsert/append/overwrite tradeoffs', 'Scheduled & event triggers', 'Idempotent retry planning'], 'Simulate two daily loads and safely replay the first window.', 'You can engineer dependable recurring Fabric loads.'),
      m('Monitoring Hub, alerts & error handling', 'Keep pipelines observable with clear failure paths and actionable alerts.', ['Monitoring Hub filters & logs', 'On-failure branches & Teams/email alerts', 'Retries & timeout guardrails', 'Capacity usage awareness'], 'Trigger a controlled failure and capture run diagnostics cleanly.', 'You can operate Fabric pipelines without guesswork.'),
      m('Capstone: Fabric ingestion & orchestration workflow', 'Combine config-driven copy, Dataflow Gen2 lookup prep, Notebook call and alerting.', ['Multi-source orchestrated flow', 'Incremental watermark proof', 'Reconciliation summary', 'Handover runbook'], 'Demonstrate normal run, failure path and replay steps.', 'You can build and support production Fabric Data Factory solutions.')
    ]
  },

  'Fabric Lakehouse': {
    summary: 'Deep-dive into Microsoft Fabric Lakehouse architecture over OneLake. Master Files vs managed Delta tables, PySpark notebooks, medallion design (Bronze/Silver/Gold), schema evolution, V-Order, OPTIMIZE/VACUUM maintenance, read-only SQL analytics endpoints and Direct Lake readiness.',
    who: 'Data engineers, Databricks/Spark users exploring Fabric, analytics engineers and DP-700 candidates.',
    prereqs: 'Basic SQL and familiarity with tables/files. Python basics help during PySpark notebook exercises.',
    outcomes: [
      'Structure Lakehouse Files/ and managed Delta Tables/ cleanly for Bronze, Silver and Gold zones',
      'Implement deterministic PySpark cleaning, deduplication and ACID Delta MERGE workflows',
      'Optimize read performance using right-sized partitions, compaction, V-Order and VACUUM',
      'Expose curated tables safely via the SQL analytics endpoint, shortcuts and Direct Lake models'
    ],
    projectTitle: 'Multi-Layer Fabric Lakehouse with Maintenance & SQL Endpoint',
    projectDesc: 'Land raw JSON/CSV extracts in Files/, build Bronze/Silver/Gold Delta tables with PySpark, add schema checks, compact small files, verify read-only SQL analytics endpoint queries and document shortcut sharing.',
    projectSteps: [['FILES', 'Raw Landing', 'CSV / JSON / Parquet'], ['TABLES', 'Bronze → Silver', 'PySpark + MERGE'], ['OPTIMIZE', 'Delta Care', 'Compact & V-Order'], ['SERVE', 'SQL + Direct Lake', 'Curated access']],
    tools: 'Fabric Lakehouse · OneLake · Delta Lake · PySpark · Spark SQL · Shortcuts · SQL Analytics Endpoint · V-Order · Direct Lake',
    metaDescHyd: 'Microsoft Fabric Lakehouse training in Hyderabad: OneLake Files & Tables, Delta Lake, PySpark, medallion layers, V-Order & SQL analytics endpoint.',
    metaDescOnline: 'Live online Fabric Lakehouse course across India. Master OneLake storage, Delta tables, medallion architecture, maintenance & Direct Lake.',
    answer: 'Fabric Lakehouse training teaches how open Delta tables, Spark notebooks and SQL analytics endpoints work together inside OneLake.',
    related: ['OneLake', 'Delta Lake', 'Microsoft Fabric Data Engineering', 'Lakehouse Architecture'],
    extraFaqs: [
      ['Can I modify data using SQL in a Fabric Lakehouse?', 'No — the Lakehouse SQL analytics endpoint is read-only for querying Delta tables. Writes happen through Spark notebooks, Copy Activity, pipelines or Dataflows Gen2.'],
      ['When should I use a Lakehouse instead of a Fabric Warehouse?', 'Use a Lakehouse for mixed file formats, Spark engineering and medallion pipelines; use a Warehouse for T-SQL-first dimensional modeling and multi-table transactions.'],
      ['What is V-Order in Microsoft Fabric?', 'V-Order applies write-time sorting, row-group and compression optimization to Parquet files inside Delta tables to accelerate downstream read engines like Direct Lake and SQL endpoints.']
    ],
    modules: [
      m('Lakehouse architecture inside OneLake', 'Understand how Files/, Tables/, Delta logs and the SQL analytics endpoint fit together.', ['Lakehouse vs Warehouse vs KQL DB', 'OneLake URI anatomy', 'Managed vs external Delta tables', 'Workspace placement patterns'], 'Sketch a medallion Lakehouse mapping every consumer to its endpoint.', 'You can explain Fabric Lakehouse internals accurately.'),
      m('Landing raw data & OneLake shortcuts', 'Stage incoming batch files cleanly or reference external data without copying.', ['Files/ folder naming conventions', 'Upload vs Copy vs Shortcuts', 'Handling nested JSON/CSV extracts', 'Retention & quarantine folders'], 'Design a Bronze landing structure combining copy and shortcut sources.', 'You can organize raw storage cleanly for replay and audit.'),
      m('Creating & transforming Delta tables with PySpark', 'Write clean notebook code promoting raw files into typed, governed Delta tables.', ['Explicit schema enforcement', 'Handling malformed records', 'DataFrame cleaning & enrichment', 'Spark SQL interoperability'], 'Promote sample Bronze files into typed Silver Delta tables.', 'You can build predictable Spark ingestion notebooks.'),
      m('Medallion layers & idempotent Delta MERGE', 'Prevent duplicates and preserve clean lineage across Bronze, Silver and Gold.', ['Bronze append vs Silver merge', 'Window deduplication patterns', 'Gold business aggregates', 'Schema evolution guardrails'], 'Test double-run idempotency on an incremental MERGE load.', 'You can design trustworthy medallion Lakehouse layers.'),
      m('Table maintenance: compaction, V-Order & VACUUM', 'Keep Delta tables fast and lean as daily micro-batches accumulate.', ['Small-files problem diagnosis', 'OPTIMIZE & bin-compaction', 'V-Order benefits & tradeoffs', 'VACUUM & time-travel retention'], 'Compare file counts before and after compacting a fragmented table.', 'You can maintain healthy Lakehouse storage performance.'),
      m('SQL analytics endpoint & views', 'Serve curated Gold tables cleanly to SQL users and reporting tools.', ['Read-only endpoint capabilities', 'Creating views & semantic layers', 'Row-level & object-level security', 'T-SQL query tuning basics'], 'Create analytical views and verify metrics against PySpark outputs.', 'You can bridge Spark outputs cleanly to SQL consumers.'),
      m('Direct Lake readiness & governance', 'Prepare Delta tables so BI models read straight from OneLake reliably.', ['Direct Lake framing & fallbacks', 'Avoiding unsupported column patterns', 'Endorsement & lineage tracking', 'Monitoring Spark/SQL access'], 'Audit a Gold star schema against Direct Lake best practices.', 'You can deliver BI-friendly Lakehouse tables.'),
      m('Capstone: governed Fabric Lakehouse build', 'Deliver a complete Lakehouse with Bronze/Silver/Gold tables, maintenance and SQL docs.', ['End-to-end notebook pipeline', 'Delta maintenance checklist', 'Access control matrix', 'Consumer data contract'], 'Walk through schema enforcement, replay safety and endpoint queries.', 'You can own Fabric Lakehouse engineering end to end.')
    ]
  },

  'Fabric Data Warehouse': {
    summary: 'Master SQL-centric enterprise data warehousing inside Microsoft Fabric. Learn T-SQL warehouse creation, full DDL/DML, dimensional star-schema modeling, ingestion via COPY INTO & pipelines, cross-database Lakehouse querying, security (RLS/CLS/masking) and performance optimization.',
    who: 'SQL developers, BI/data warehouse developers, Synapse/SQL Server professionals and data engineers building analytical warehouses in Fabric.',
    prereqs: 'Comfortable with SQL (JOINs, GROUP BY, CTEs, window functions). Experience with SQL Server or Synapse is helpful.',
    outcomes: [
      'Design scalable star schemas using full T-SQL DDL/DML inside Microsoft Fabric Data Warehouse',
      'Load high-volume Delta tables cleanly using COPY INTO, pipelines and stored procedures',
      'Join Warehouse tables seamlessly with Lakehouse data using cross-database T-SQL queries',
      'Secure and optimize warehouses with RLS, CLS, dynamic data masking and workload monitoring'
    ],
    projectTitle: 'Enterprise T-SQL Star Schema Warehouse in Microsoft Fabric',
    projectDesc: 'Build a dimensional sales/operations warehouse with staging, SCD Type 2 dimensions, fact tables, COPY INTO ingestion, cross-database Lakehouse joins, Row-Level Security and reconciled KPI views.',
    projectSteps: [['INGEST', 'COPY INTO', 'Staging loads'], ['MODEL', 'Star Schema', 'Dims & facts (T-SQL)'], ['SECURE', 'RLS / CLS', 'Masking & roles'], ['SERVE', 'Views & BI', 'Direct Lake ready']],
    tools: 'Fabric Data Warehouse · T-SQL · COPY INTO · Star Schema · SCD Type 2 · Cross-DB Queries · RLS/CLS · Dynamic Data Masking · OneLake · Direct Lake',
    metaDescHyd: 'Microsoft Fabric Data Warehouse training in Hyderabad: T-SQL, star schemas, SCD Type 2, COPY INTO, cross-DB queries, RLS & performance tuning.',
    metaDescOnline: 'Live online Fabric Data Warehouse course across India. Build enterprise T-SQL dimensional models, security policies & optimized Delta warehouses.',
    answer: 'Fabric Data Warehouse training develops SQL-first dimensional modeling, ingestion, governance and query optimization skills inside Microsoft Fabric.',
    related: ['Data Warehousing', 'Azure Synapse Analytics', 'Fabric Lakehouse', 'Advanced SQL'],
    extraFaqs: [
      ['How is Fabric Data Warehouse different from a Lakehouse?', 'Fabric Data Warehouse gives SQL teams full T-SQL DDL/DML, multi-table transactions and familiar schema management, while a Lakehouse emphasizes files, PySpark notebooks and a read-only SQL endpoint.'],
      ['Does Fabric Data Warehouse store data in proprietary format?', 'No — all tables are stored automatically in open Delta Parquet format inside OneLake, so Spark notebooks and Direct Lake models can read them seamlessly.'],
      ['Can I query a Fabric Lakehouse from inside a Fabric Warehouse?', 'Yes — three-part naming lets T-SQL queries join Warehouse tables directly with Lakehouse SQL analytics endpoint tables in the same workspace.']
    ],
    modules: [
      m('Fabric Warehouse architecture & OneLake storage', 'Understand open Delta-backed T-SQL warehousing without manual cluster provisioning.', ['Warehouse vs Lakehouse decision rules', 'Autonomous compute scaling', 'Schemas & object organization', 'Delta Parquet storage under the hood'], 'Map a traditional SQL Server warehouse onto Fabric Warehouse items.', 'You can architect SQL-first Fabric solutions confidently.'),
      m('Dimensional modeling & star schemas', 'Build analytical models that answer business questions accurately and simply.', ['Fact, dimension & grain definition', 'Surrogate vs natural keys', 'Conformed dimensions & date table', 'Handling degenerate dimensions'], 'Design a clean star schema preventing many-to-many double counts.', 'You can create reliable business-ready warehouse schemas.'),
      m('Data ingestion: COPY INTO, pipelines & CTAS', 'Load high-volume datasets efficiently using repeatable SQL and pipeline patterns.', ['COPY INTO syntax & error handling', 'CTAS staging transformations', 'Pipeline & Dataflow Gen2 loads', 'Full vs incremental load patterns'], 'Load staged Parquet files into a warehouse schema using COPY INTO.', 'You can ingest data quickly without slow row-by-row inserts.'),
      m('T-SQL stored procedures & SCD Type 2 logic', 'Implement maintainable historical tracking and incremental merges using T-SQL.', ['Reusable stored procedures', 'SCD Type 1 vs Type 2 loading', 'Deduplication & key reconciliation', 'Transaction boundaries'], 'Write a T-SQL SCD Type 2 update for a sample customer dimension.', 'You can track attribute history accurately in T-SQL.'),
      m('Cross-database querying with Fabric Lakehouse', 'Unite Spark engineering outputs and SQL modeling seamlessly across OneLake.', ['Three-part naming queries', 'Lakehouse-to-Warehouse patterns', 'Zero-copy joins & views', 'Avoiding unnecessary staging duplicates'], 'Join a Lakehouse Silver table with a Warehouse dimension via view.', 'You can combine SQL and Spark teams on shared data.'),
      m('Security: RLS, CLS, masking & permissions', 'Protect sensitive customer and financial columns at the warehouse layer.', ['SQL granular permissions', 'Row-Level Security predicates', 'Column-Level Security', 'Dynamic Data Masking'], 'Apply RLS + email masking and verify behavior under a viewer role.', 'You can enforce fine-grained warehouse governance.'),
      m('Performance tuning, Git & monitoring', 'Diagnose slow queries, manage schema versions and watch capacity usage.', ['Query insights & DMVs', 'Statistics & avoiding scan traps', 'Time travel queries for recovery', 'Git integration & SQL project CI/CD'], 'Inspect a slow aggregation query and validate improved runtime.', 'You can tune and version-control Fabric warehouses safely.'),
      m('Capstone: governed Fabric Data Warehouse', 'Deliver a full dimensional model with COPY INTO loads, SCD Type 2, RLS and KPI views.', ['DDL + load procedures', 'Cross-DB Lakehouse view', 'Security & audit verification', 'Reconciliation summary'], 'Present schema grain, load flow and security tests clearly.', 'You can lead SQL warehousing projects in Microsoft Fabric.')
    ]
  },

  'OneLake': {
    summary: 'Master Microsoft Fabric’s tenant-wide logical data lake — OneLake. Understand unified Delta storage, folder conventions, OneLake Explorer, internal and external shortcuts (ADLS Gen2, S3, GCS, Dataverse), security inheritance, sharing boundaries, disaster recovery and eliminating redundant data copies.',
    who: 'Data engineers, cloud storage architects, platform admins and teams planning multi-workspace or hybrid Azure-to-Fabric data sharing.',
    prereqs: 'Basic familiarity with folders, files, cloud storage and tabular analytics concepts.',
    outcomes: [
      'Architect clean OneLake workspace, domain and medallion layouts across multiple teams',
      'Implement zero-copy shortcuts to ADLS Gen2, S3, GCS and internal Fabric items safely',
      'Compare shortcut vs physical copy tradeoffs for cost, freshness, security and governance',
      'Design least-privilege OneLake data access controls and lifecycle/recovery practices'
    ],
    projectTitle: 'Multi-Team OneLake Governance & Shortcut Architecture',
    projectDesc: 'Design a tenant-wide OneLake blueprint linking an external ADLS Gen2 lake and internal Bronze/Silver/Gold workspaces via shortcuts, complete with RBAC/data access matrix, naming standards and copy-vs-shortcut rationale.',
    projectSteps: [['FOUNDATION', 'OneLake Tree', 'Domains & workspaces'], ['SHORTCUTS', 'Zero-Copy Links', 'ADLS / S3 / Internal'], ['ACCESS', 'Governance', 'Roles & labeling'], ['HYGIENE', 'Lifecycle', 'Recovery & audit']],
    tools: 'OneLake · OneLake Explorer · Shortcuts · Delta Parquet · ADLS Gen2 · Amazon S3 · Workspace Roles · Sensitivity Labels · Data Mesh Concepts',
    metaDescHyd: 'OneLake training in Hyderabad: zero-copy shortcuts, ADLS Gen2/S3 integration, OneLake Explorer, security, governance & medallion architecture.',
    metaDescOnline: 'Live online OneLake course across India. Master Microsoft Fabric’s logical data lake, shortcuts, data access governance & hybrid sharing.',
    answer: 'OneLake training teaches how to organize, share and govern data across Microsoft Fabric and external cloud lakes without redundant copies.',
    related: ['Fabric Lakehouse', 'Azure Data Lake Storage', 'Microsoft Fabric Data Engineering', 'DP-700 Certification Preparation'],
    extraFaqs: [
      ['What does “OneLake is the OneDrive for data” mean?', 'Every Fabric tenant gets a single unified logical data lake automatically. All workspaces, Lakehouses and Warehouses store items inside it using open Delta Parquet format, removing isolated silos.'],
      ['Do OneLake shortcuts work with AWS S3 and Google Cloud?', 'Yes — OneLake supports external shortcuts to ADLS Gen2, Amazon S3, S3-compatible sources and Google Cloud Storage (verify latest connector availability on Microsoft Learn).'],
      ['When should I copy data instead of creating a shortcut?', 'Copy when you need an immutable snapshot independent of source deletes, cross-region latency isolation, or heavy transformation into a distinct curated format.']
    ],
    modules: [
      m('OneLake mental model & tenant hierarchy', 'Understand why OneLake eliminates per-team storage account sprawl.', ['Single logical lake per tenant', 'Domains, workspaces & items', 'Open Delta Parquet contract', 'OneLake vs ADLS Gen2 comparison'], 'Map three siloed storage accounts onto a clean OneLake hierarchy.', 'You can explain OneLake’s architecture clearly to stakeholders.'),
      m('Paths, URIs & OneLake file explorer', 'Navigate and automate access to OneLake files and tables cleanly.', ['ABFSS & HTTPS OneLake paths', 'OneLake Explorer desktop sync', 'Files/ vs Tables/ layout rules', 'Cross-workspace addressing'], 'Document deterministic URIs for raw, silver and gold items.', 'You can standardize paths across pipelines and notebooks.'),
      m('Internal & external OneLake shortcuts', 'Share large datasets across workspaces and clouds with zero physical duplication.', ['Internal Fabric shortcuts', 'External ADLS Gen2 / S3 / GCS links', 'Delta table recognition rules', 'Caching & egress considerations'], 'Draft a shortcut topology connecting Azure Databricks Gold to Fabric.', 'You can design zero-copy multi-cloud analytics sharing.'),
      m('Shortcut vs physical copy decision framework', 'Avoid fragile dependencies or runaway egress bills by picking the right sharing mode.', ['Freshness & ownership criteria', 'Source deletion/mutation risks', 'Region & latency tradeoffs', 'Network egress awareness'], 'Evaluate 6 real enterprise datasets: shortcut vs copy with justification.', 'You can defend data sharing tradeoffs in architecture reviews.'),
      m('Security, workspace roles & OneLake access', 'Apply least-privilege protection across shared workspaces and shortcuts.', ['Workspace role boundaries', 'OneLake data access roles concepts', 'Delegated vs pass-through auth', 'Sensitivity labels & endorsement'], 'Build a permissions matrix separating producers, consumers and auditors.', 'You can govern shared data lakes safely.'),
      m('Data mesh & domain ownership patterns', 'Scale OneLake cleanly when multiple business units publish trusted data products.', ['Central vs federated governance', 'Producer/consumer data contracts', 'Naming, discoverability & catalog', 'Preventing shortcut spaghetti'], 'Sketch a 3-domain OneLake governance map with clear owners.', 'You can structure scalable enterprise OneLake adoption.'),
      m('Monitoring, retention, soft delete & recovery', 'Protect business data against accidental drops and stale file bloat.', ['Soft delete & recovery windows', 'Delta time travel vs backups', 'Orphaned shortcut monitoring', 'Storage & transaction awareness'], 'Write a short recovery runbook for an accidentally dropped Delta table.', 'You can support OneLake assets reliably in production.'),
      m('Capstone: OneLake architecture blueprint', 'Deliver a complete sharing, security, shortcut and governance design specification.', ['Tenant hierarchy diagram', 'Shortcut vs copy register', 'Access & compliance checklist', 'Operations handover'], 'Present your design answering cross-cloud sharing and security reviews.', 'You can own OneLake architecture on Microsoft Fabric projects.')
    ]
  },

  'Fabric Data Pipelines': {
    summary: 'Design resilient, reusable data pipelines inside Microsoft Fabric. Focus on orchestration patterns: control tables, Lookup/ForEach/Until loops, dynamic expressions, child pipelines, failure handling, webhook/Teams alerts, scheduling, parameters and orchestrating Notebooks, Copy and Dataflows together.',
    who: 'ETL engineers, Fabric Data Factory users, analytics engineers and DP-700 candidates building end-to-end orchestration.',
    prereqs: 'Basic familiarity with data tables, files and Fabric workspaces. SQL basics help for Lookup/watermark queries.',
    outcomes: [
      'Build modular parent/child Fabric pipelines driven by dynamic parameters and metadata tables',
      'Combine Copy Activity, Dataflows Gen2, PySpark Notebooks and Warehouse scripts in one DAG',
      'Design watermark-driven incremental runs, retries, timeouts and safe failure replays',
      'Monitor run histories, configure automated alerts and track capacity impact'
    ],
    projectTitle: 'End-to-End Orchestrated Fabric Pipeline DAG',
    projectDesc: 'Create a parent orchestrator pipeline that pulls active sources from metadata, executes parallel incremental ingestion, runs a PySpark Silver transformation notebook, executes reconciliation checks and routes alerts on failure.',
    projectSteps: [['PLAN', 'Metadata Loop', 'Config & params'], ['RUN', 'Copy + Notebook', 'Dependency DAG'], ['VERIFY', 'Quality Gate', 'Row-count checks'], ['ALERT', 'On-Failure', 'Logs & replay']],
    tools: 'Fabric Data Pipelines · Parameters · Dynamic Expressions · Lookup/ForEach/Until · Copy Activity · Notebook Activity · Webhooks · Monitoring Hub',
    metaDescHyd: 'Fabric Data Pipelines training in Hyderabad: dynamic parameters, metadata loops, Notebook orchestration, watermarks, retries & alert workflows.',
    metaDescOnline: 'Live online Fabric Data Pipelines course across India. Build modular, incremental, self-healing orchestration workflows inside Microsoft Fabric.',
    answer: 'Fabric Data Pipelines training specializes in orchestrating ingestion, transformations, dependencies, monitoring and failure recovery inside Fabric.',
    related: ['Microsoft Fabric Data Factory', 'Data Pipelines', 'Microsoft Fabric Data Engineering', 'DP-700 Certification Preparation'],
    extraFaqs: [
      ['How is this different from Fabric Data Factory training?', 'Fabric Data Factory covers both Copy/Dataflows Gen2 ingestion and pipelines broadly. This track zooms deeper into orchestration DAG design, loops, dynamic expressions, error paths and multi-workload chaining.'],
      ['Can a Fabric pipeline trigger a PySpark notebook with parameters?', 'Yes — pass runtime values (like runDate or tableName) directly into base parameters of a Fabric Notebook activity and branch downstream on its exit output.'],
      ['How do pipelines handle transient API or SQL failures?', 'Use per-activity Retry count and interval settings, explicit timeouts, and Upon Failure branches that log details and send email/Teams notifications.']
    ],
    modules: [
      m('Orchestration principles & DAG design', 'Think in dependencies, idempotency and failure domains before dragging activities.', ['Task dependencies (Success/Fail/Skip)', 'Parent vs child pipeline modularity', 'Control flow vs compute tasks', 'Naming & folder standards'], 'Map a 6-step ingestion-to-Gold DAG with explicit error paths.', 'You can architect readable, modular pipeline workflows.'),
      m('Parameters, variables & dynamic expressions', 'Make one pipeline serve any date, environment or table cleanly.', ['Pipeline vs global parameters', 'Set/Append Variable patterns', 'Expression functions & JSON parsing', 'Safe default values'], 'Write dynamic paths and SQL queries driven purely by runtime parameters.', 'You can eliminate hardcoded brittle pipeline logic.'),
      m('Metadata-driven loops (Lookup, ForEach, Until)', 'Scale cleanly to dozens of tables or paginated REST APIs without duplication.', ['Control table design', 'Lookup & ForEach batch counts', 'Until loops for API pagination', 'Preventing source overload'], 'Build a looped ingestion pattern with controlled parallelism.', 'You can orchestrate large source inventories cleanly.'),
      m('Chaining Copy, Dataflows Gen2 & Notebooks', 'Pass context between low-code ingestion and code-first PySpark transformations.', ['Notebook base parameters & exit values', 'Calling Dataflows Gen2 & stored procs', 'Passing watermark/status outputs', 'Conditional branching (If/Switch)'], 'Trigger Copy → Notebook transform → SQL check from one orchestrator.', 'You can coordinate mixed Fabric workloads reliably.'),
      m('Incremental runs, watermarks & backfill design', 'Process only changed intervals while keeping historical replays effortless.', ['High-watermark tracking', 'Date-window slicing patterns', 'Updating state only after success', 'Safe backfill runbooks'], 'Simulate a missed weekend load and backfill slices without duplicates.', 'You can deliver reliable incremental orchestration.'),
      m('Error handling, retries & automated alerting', 'Detect problems immediately and surface exact failure context to operators.', ['Retry & timeout configuration', 'Fail & Wait activities', 'Teams / Outlook alert activities', 'Webhook integrations'], 'Wire an Upon Failure alert containing pipeline name and run ID.', 'You can shorten incident triage significantly.'),
      m('Scheduling, CI/CD & Monitoring Hub', 'Run pipelines on predictable schedules and promote changes safely via Git.', ['Schedule & event trigger patterns', 'Git integration & PR reviews', 'Deployment pipeline considerations', 'Monitoring Hub KPIs'], 'Review historical run durations and flag slow outlier activities.', 'You can operate and evolve Fabric pipelines professionally.'),
      m('Capstone: self-healing Fabric orchestration DAG', 'Deliver a full metadata-driven DAG with Notebook handoff, quality gate and alerting.', ['Parent/child modular design', 'Watermark + replay test', 'Alerting & audit table', 'Operational runbook'], 'Demonstrate normal run, forced error alert and clean replay.', 'You can defend production orchestration design in interviews.')
    ]
  },

  'Real-Time Intelligence': {
    summary: 'Build live streaming analytics in Microsoft Fabric using Real-Time Intelligence. Master Eventstream ingestion, Eventhouse architecture, KQL (Kusto Query Language) databases, streaming transformations, windowing, anomaly spotting, real-time dashboards, Activator alerts and Lakehouse integration.',
    who: 'Data engineers adding streaming/KQL skills, IoT/telemetry engineers, log-analytics professionals and DP-700 candidates.',
    prereqs: 'Comfortable with basic SQL filtering/aggregation. No prior KQL or streaming experience required.',
    outcomes: [
      'Ingest and route live events from APIs, Event Hubs or sample streams using Fabric Eventstream',
      'Model and query time-series data rapidly using Eventhouse and KQL (Kusto Query Language)',
      'Handle event time, window aggregations, late-arriving records and Lakehouse archival cleanly',
      'Trigger proactive threshold alerts and build live operational views with Fabric Activator'
    ],
    projectTitle: 'Live Telemetry Stream to Eventhouse & Gold Lakehouse',
    projectDesc: 'Stream simulated order/IoT events through Eventstream, filter and enrich in flight, land into an Eventhouse KQL database, run 5-minute window aggregations in KQL, route historical copies to a Lakehouse and define threshold alerts.',
    projectSteps: [['STREAM', 'Eventstream', 'Live ingestion'], ['ROUTE', 'Transform', 'Filter & enrich'], ['QUERY', 'Eventhouse KQL', 'Time windows'], ['ACT', 'Alerts + Lake', 'Activator & Delta']],
    tools: 'Real-Time Intelligence · Eventstream · Eventhouse · KQL · Real-Time Hub · Data Activator · Azure Event Hubs · Fabric Lakehouse',
    metaDescHyd: 'Microsoft Fabric Real-Time Intelligence training in Hyderabad: Eventstream, Eventhouse, KQL queries, streaming analytics, Activator & DP-700 prep.',
    metaDescOnline: 'Live online Fabric Real-Time Intelligence course across India. Master Eventstream, KQL databases, live dashboards, alerts & streaming labs.',
    answer: 'Real-Time Intelligence training builds streaming ingestion, KQL querying, Eventhouse design and automated alerting skills inside Microsoft Fabric.',
    related: ['DP-700 Certification Preparation', 'Microsoft Fabric Data Engineering', 'Fabric Lakehouse', 'Data Pipelines'],
    extraFaqs: [
      ['Why is KQL required for DP-700 preparation?', 'Microsoft’s DP-700 objectives include ingesting, transforming and querying streaming data using Eventstreams and KQL inside Fabric Real-Time Intelligence.'],
      ['When should I use Eventhouse instead of a Fabric Lakehouse?', 'Use Eventhouse when sub-second queries over high-frequency append-only logs, IoT telemetry or time-series events matter; use Lakehouse for batch/micro-batch medallion curation.'],
      ['Can streaming data also land in OneLake Delta tables?', 'Yes — Eventstream can route live events simultaneously to an Eventhouse for hot real-time KQL queries and to a Lakehouse Delta table for long-term analytics.']
    ],
    modules: [
      m('Streaming concepts & Real-Time Intelligence map', 'Compare batch vs micro-batch vs continuous streaming and where Fabric fits.', ['Event time vs processing time', 'Late-arriving & duplicate events', 'Real-Time Hub & Eventstream role', 'Hot vs cold analytical paths'], 'Classify 5 use cases into batch Lakehouse vs Real-Time Eventhouse.', 'You can choose streaming only when latency genuinely justifies it.'),
      m('Ingesting & routing with Eventstream', 'Connect live event sources and split streams cleanly across destinations.', ['Eventstream sources & custom endpoints', 'Event Hubs integration overview', 'Filter, aggregate & manage fields', 'Dual routing to Eventhouse + Lakehouse'], 'Design an Eventstream filtering error events into an alert stream.', 'You can build low-code streaming ingestion pipelines.'),
      m('Eventhouse & KQL database architecture', 'Store high-velocity telemetry efficiently with smart retention and caching policies.', ['Eventhouse vs classic Lakehouse', 'Hot cache vs cold retention', 'Table schemas & ingestion mapping', 'Partitioning & compression basics'], 'Configure retention and caching rules matching 7-day hot / 1-year cold.', 'You can balance query speed with storage footprint.'),
      m('KQL fundamentals for data engineers', 'Write readable, fast Kusto queries using pipes, filters and time operators.', ['where, project, extend & take', 'summarize, count() & dcount()', 'bin() time-window aggregations', 'Sorting, top-N & rendering basics'], 'Write 8 KQL queries analyzing simulated telemetry latency and spikes.', 'You can explore streaming datasets fluently in KQL.'),
      m('Advanced KQL: joins, parsing & anomaly patterns', 'Handle messy JSON payloads and correlate live streams against reference data.', ['parse_json() & mv-expand', 'lookup & join operators', 'arg_max() latest-state queries', 'Baseline vs spike detection'], 'Extract nested JSON event fields and find top failing devices.', 'You can answer real operational questions with KQL.'),
      m('Real-Time Dashboards & Fabric Activator', 'Turn live queries into visual monitoring and automated alerts.', ['Building low-latency visual tiles', 'Time-filter parameters', 'Activator rules & threshold triggers', 'Teams / email alert routing'], 'Define an alert rule when 5-minute error rate exceeds a threshold.', 'You can move from passive charts to proactive monitoring.'),
      m('OneLake availability & hybrid batch+stream', 'Combine hot KQL data with historical Gold Lakehouse tables cleanly.', ['Eventhouse OneLake shortcut availability', 'Lambda/Kappa patterns in Fabric', 'Deduplication between hot & cold', 'Monitoring ingestion lag'], 'Trace one unified query joining live orders with customer dimensions.', 'You can integrate streaming seamlessly into lakehouse platforms.'),
      m('Capstone: live telemetry monitoring pipeline', 'Deliver a documented Eventstream → Eventhouse KQL → Alert + Lakehouse flow.', ['Event schema & ingestion map', 'KQL KPI query library', 'Retention & cost plan', 'Alert & recovery notes'], 'Demo live ingestion, KQL window query and threshold trigger.', 'You can deliver Real-Time Intelligence features confidently.')
    ]
  },

  'DP-700 Certification Preparation': {
    summary: 'Structured, hands-on preparation for Microsoft Certified: Fabric Data Engineer Associate (DP-700). Align every lab directly to the official Microsoft Learn study guide: workspace lifecycle & security, OneLake, Data Factory, PySpark, Delta Lake, T-SQL, KQL streaming, monitoring and optimization.',
    who: 'Azure/Fabric data engineers, ETL/SQL developers and analysts ready to validate practical Microsoft Fabric Data Engineering skills with DP-700.',
    prereqs: 'Working comfort with SQL and basic Python/PySpark. Review Fabric Fundamentals first if workspaces and OneLake are brand new.',
    outcomes: [
      'Master all 3 published DP-700 skill domains using hands-on scenarios instead of memorization',
      'Choose confidently between Pipelines, Dataflows Gen2, PySpark Notebooks, T-SQL and KQL',
      'Configure workspace security, Git integration, deployment pipelines and OneLake access rules',
      'Diagnose slow Spark jobs, small Delta files, pipeline failures and capacity bottlenecks'
    ],
    projectTitle: 'DP-700 Exam-Aligned Practice Build',
    projectDesc: 'Execute an integrated exam-shaped scenario combining Git-connected workspaces, OneLake shortcuts, parameterized ingestion, PySpark Delta MERGE, Warehouse T-SQL view, Eventstream KQL check and Delta/Spark optimization review.',
    projectSteps: [['DOMAIN 1', 'Manage & Secure', 'Git, roles, OneLake'], ['DOMAIN 2', 'Ingest & Transform', 'PySpark, SQL, KQL'], ['DOMAIN 3', 'Monitor & Tune', 'Spark UI, V-Order'], ['REVIEW', 'Mock Scenarios', 'Official study guide']],
    tools: 'Microsoft Fabric · DP-700 Study Guide · OneLake · PySpark · Delta Lake · T-SQL · KQL · Eventstream · Data Factory · Git · Deployment Pipelines · Monitoring Hub',
    metaDescHyd: 'DP-700 training in Hyderabad: Fabric Data Engineer Associate prep covering OneLake, PySpark, SQL, KQL, Git lifecycle, optimization & exam labs.',
    metaDescOnline: 'Live online DP-700 training across India. Prepare for Microsoft Fabric Data Engineer Associate with domain-mapped labs, mock scenarios & checklist.',
    answer: 'DP-700 preparation maps hands-on Fabric ingestion, transformation, security, monitoring and optimization practice directly to Microsoft’s official study guide.',
    related: ['Microsoft Fabric Data Engineering', 'Fabric Lakehouse', 'Real-Time Intelligence', 'OneLake'],
    extraFaqs: [
      ['Does the course fee include the Microsoft DP-700 exam voucher?', 'No — exam scheduling and fees are separate through Microsoft unless explicitly confirmed for a specific batch. Always verify pricing on Microsoft Learn.'],
      ['Is DP-700 hands-on or mostly theory?', 'DP-700 strongly rewards practical engineering judgment — knowing how to read PySpark/SQL/KQL snippets, spot optimization fixes, pick the right Fabric item and apply workspace security.'],
      ['Where should I check for updates to DP-700 objectives?', 'Always use the official Microsoft Learn DP-700 study guide as the source of truth before scheduling your exam.']
    ],
    modules: [
      m('DP-700 blueprint & official study guide walkthrough', 'Break every published domain into measurable hands-on tasks and gap checks.', ['3 official exam domain review', 'Self-assessment skills matrix', 'Setting up a practice plan', 'Reading scenario questions calmly'], 'Complete a personal gap tracker highlighting high-priority DP-700 topics.', 'You have a focused, realistic roadmap aligned to Microsoft Learn.'),
      m('Domain 1: Workspaces, lifecycle & Git CI/CD', 'Practice workspace roles, version control and promoting assets cleanly across stages.', ['Admin/Member/Contributor/Viewer traps', 'Git integration & branch workflows', 'Deployment pipelines & rules', 'Endorsement & sensitivity labels'], 'Trace a Dev→Test→Prod promotion and resolve a sample permission scenario.', 'You can answer lifecycle and governance exam items accurately.'),
      m('Domain 1: Security, OneLake & data access', 'Lock down Fabric items, SQL endpoints and shared shortcuts with least privilege.', ['Workspace vs item vs OneLake access', 'RLS, CLS & dynamic data masking', 'Private networking concepts', 'Shortcut security behavior'], 'Review 5 access scenarios and assign minimum required permissions.', 'You can solve DP-700 security questions without guesswork.'),
      m('Domain 2: Ingestion (Pipelines, Dataflows, Shortcuts)', 'Pick the fastest, cleanest ingestion method for batch, copy and zero-copy scenarios.', ['Copy Activity vs Dataflow Gen2', 'OneLake shortcuts vs copy tradeoffs', 'Watermarks & dynamic loops', 'Eventstream ingestion patterns'], 'Match 8 exam-style source scenarios to the optimal ingestion tool.', 'You can pick the right ingestion pattern under exam time pressure.'),
      m('Domain 2: PySpark, Delta & SQL transformations', 'Write and read realistic transformation snippets accurately.', ['PySpark DataFrame & window dedup', 'Delta MERGE, schema drift & SCD2', 'T-SQL Warehouse transformations', 'JSON flattening & data cleansing'], 'Debug 6 realistic PySpark/T-SQL code snippets for subtle logic bugs.', 'You can read and write exam-level transformation code confidently.'),
      m('Domain 2: Real-Time Intelligence & KQL prep', 'Cover the core Eventstream, Eventhouse and KQL patterns tested on DP-700.', ['Eventstream routing & windows', 'KQL where, extend, summarize, bin()', 'parse_json & latest-state queries', 'Hot vs cold storage rules'], 'Solve 8 timed KQL scenario queries over telemetry events.', 'You are comfortable with DP-700 streaming and KQL questions.'),
      m('Domain 3: Monitoring, debugging & optimization', 'Turn Monitoring Hub, Spark UI and Delta maintenance into fast score gains.', ['Pipeline & Spark failure diagnosis', 'Skew, shuffles, broadcast & UDF fixes', 'OPTIMIZE, V-Order, VACUUM & partitioning', 'Capacity metrics & throttling'], 'Identify root cause and fix for 6 slow or failing Fabric job profiles.', 'You can ace optimization and troubleshooting questions.'),
      m('Mock scenario review & final exam readiness', 'Practice timed scenario analysis and close remaining gaps before booking.', ['Timed multi-domain scenario drill', 'Common distractor analysis', 'Final Microsoft Learn check', 'Day-before checklist'], 'Walk through missed scenarios and explain why each correct option wins.', 'You feel prepared to schedule and tackle DP-700 methodically.')
    ]
  }
};
