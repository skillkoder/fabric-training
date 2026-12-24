// Unique course profiles and 8-module syllabi for Big Data Engineering (8 courses).
const m = (title, overview, topics, lab, outcome) => ({ title, overview, topics, lab, outcome });

export const bigDataCourses = {
  'Apache Spark': {
    summary: 'Master distributed data processing fundamentals with Apache Spark. Learn Spark architecture (driver, executors, cluster manager), DAG scheduling, jobs/stages/tasks, DataFrames, Spark SQL, Catalyst optimizer, shuffling, partitioning, caching tradeoffs and diagnosing bottlenecks via the Spark UI.',
    who: 'Backend/Python developers, SQL engineers, Big Data aspirants and Data Engineers working with Databricks, Fabric Spark or EMR/Dataproc.',
    prereqs: 'Basic comfort with SQL queries and programming logic (Python or any scripting language).',
    outcomes: [
      'Explain how Spark converts DataFrame/SQL code into distributed jobs, stages and tasks',
      'Write clean, optimized transformations avoiding unnecessary shuffles and driver memory crashes',
      'Tune joins, partitions, caching and output file sizes using Spark UI metrics and execution plans',
      'Understand Structured Streaming micro-batches, event time and checkpointing concepts'
    ],
    projectTitle: 'Performance-Benchmarked Distributed Spark Pipeline',
    projectDesc: 'Build a multi-stage Spark job processing large synthetic sales logs, capture baseline Spark UI timings, apply explicit schema + broadcast join + partition pruning fixes and document measured execution improvements.',
    projectSteps: [['PLAN', 'DAG & Stages', 'Logical → Physical'], ['PROCESS', 'DataFrames', 'Joins & windows'], ['TUNE', 'Spark UI', 'Fix skew & shuffle'], ['WRITE', 'Optimized Out', 'Right-sized files']],
    tools: 'Apache Spark · Spark SQL · Catalyst Optimizer · Tungsten · Spark UI · AQE · Parquet · Delta Lake · Structured Streaming',
    metaDescHyd: 'Apache Spark training in Hyderabad: distributed architecture, DAGs, Spark SQL, Catalyst, Spark UI tuning, skew handling & streaming concepts.',
    metaDescOnline: 'Live online Apache Spark course across India. Master distributed execution, jobs/stages/tasks, Spark SQL, shuffle tuning & performance labs.',
    answer: 'Apache Spark training builds deep distributed-execution understanding for processing and tuning large-scale batch and streaming data.',
    related: ['PySpark', 'Distributed Data Processing', 'Databricks', 'Delta Lake'],
    extraFaqs: [
      ['What is the difference between Apache Spark and PySpark?', 'Apache Spark is the distributed processing engine itself. PySpark is the Python API used to write Spark jobs (alongside SQL, Scala and Java).'],
      ['Why do interviewers ask so much about shuffles?', 'Wide transformations (joins, groupBy, distinct) move data across the network between executors — shuffles dominate runtime, disk spill and cost on real clusters.'],
      ['Does this apply to both Azure Databricks and Microsoft Fabric?', 'Yes — both run Apache Spark under the hood, so DAGs, Catalyst plans, Spark UI and tuning habits transfer identically.']
    ],
    modules: [
      m('Why distributed engines exist & Spark architecture', 'Understand driver, executors, cluster managers and distributed memory execution.', ['Single-node limits vs scale-out', 'Driver, executor & slot roles', 'Cluster deployment modes', 'Hadoop/HDFS vs cloud object storage'], 'Trace memory and task placement for a 4-executor cluster.', 'You can explain Spark’s runtime architecture accurately.'),
      m('DAGs, lazy evaluation, jobs, stages & tasks', 'See exactly how code turns into scheduled physical work across partitions.', ['Transformations vs actions', 'Narrow vs wide dependencies', 'Shuffle boundaries creating stages', 'Partition = task parallelism'], 'Draw the DAG and stage boundaries for a filter → join → groupBy job.', 'You can predict Spark execution before pressing Run.'),
      m('DataFrames, Spark SQL & Catalyst optimizer', 'Leverage Spark’s query planner to generate fast vectorized execution automatically.', ['Logical vs optimized vs physical plan', 'Predicate pushdown & column pruning', 'Reading df.explain(True)', 'Built-in functions vs UDF blind spots'], 'Compare physical plans for filtered Parquet vs unpruned queries.', 'You can use execution plans to guide coding decisions.'),
      m('Partitioning, bucketing & output file sizing', 'Balance parallelism cleanly without triggering OOMs or tiny-file explosions.', ['Input splits & partition counts', 'repartition() vs coalesce()', 'Disk partitioning vs bucketing', 'Right-sizing Parquet outputs'], 'Benchmark output file sizes before and after coalesce/repartition.', 'You can manage data layout for fast downstream reads.'),
      m('Join strategies & data skew mitigation', 'Choose broadcast, sort-merge or shuffle-hash joins intentionally.', ['Broadcast hash vs sort-merge join', 'Detecting skewed keys in Spark UI', 'Null filtering & key salting', 'Adaptive Query Execution (AQE)'], 'Fix a simulated skewed join and document task duration balance.', 'You can solve one of Spark’s most common production issues.'),
      m('Caching, persistence & memory management', 'Know when caching helps multi-use DataFrames — and when it wastes RAM.', ['Execution vs storage memory', 'MEMORY_AND_DISK vs DISK_ONLY', 'When NOT to cache', 'Unpersisting cleanly'], 'Measure a 2-action job with and without strategic caching.', 'You can manage executor memory responsibly.'),
      m('Structured Streaming foundations', 'Extend Spark batch thinking to unbounded event streams cleanly.', ['Micro-batch execution model', 'Event time vs processing time', 'Watermarks & late-arriving data', 'Checkpointing & output modes'], 'Design a windowed streaming aggregation with restart recovery.', 'You can reason about batch vs streaming tradeoffs.'),
      m('Capstone: Spark UI tuning benchmark', 'Deliver a documented job showing baseline metrics, root cause and verified speedup.', ['Baseline Spark UI capture', 'Two targeted optimizations', 'Before/after comparison table', 'Cluster sizing note'], 'Present execution plan evidence defending every tuning decision.', 'You can diagnose and optimize Apache Spark jobs professionally.')
    ]
  },

  'PySpark': {
    summary: 'Write clean, production-grade distributed data pipelines in Python with PySpark. Master DataFrames, explicit StructType schemas, joins, window functions, aggregations, date/string cleaning, malformed JSON handling, UDF alternatives, Delta writes, unit testing and performance debugging.',
    who: 'Python developers, SQL/ETL developers, data analysts upgrading from Pandas and aspiring Databricks/Fabric Data Engineers.',
    prereqs: 'Basic Python (functions, lists, dicts) and SQL fundamentals (JOINs, GROUP BY).',
    outcomes: [
      'Translate Pandas and SQL logic cleanly into scalable PySpark DataFrame transformations',
      'Read CSV, JSON and Parquet with explicit schemas and quarantine malformed records safely',
      'Solve deduplication, running totals and ranking tasks using Spark window functions',
      'Avoid UDF bottlenecks, driver OOMs, skew and small files in real pipelines'
    ],
    projectTitle: 'Modular PySpark ETL Pipeline with Quality Checks',
    projectDesc: 'Build a reusable PySpark job ingesting messy JSON/CSV logs with explicit schemas, separating bad rows into a quarantine dataset, deduplicating with windows, joining lookup dimensions via broadcast and writing tested Delta/Parquet outputs.',
    projectSteps: [['READ', 'Explicit Schema', 'Quarantine bad rows'], ['CLEAN', 'Window Dedup', 'Built-in functions'], ['JOIN', 'Broadcast + Agg', 'Curated KPIs'], ['TEST', 'Idempotent Out', 'Verify reruns']],
    tools: 'PySpark · Python · Spark SQL · Window Functions · StructType · Broadcast Joins · Delta Lake · pytest/Chispa Concepts',
    metaDescHyd: 'PySpark training in Hyderabad: DataFrames, explicit schemas, joins, windows, Spark SQL, Delta Lake, UDF alternatives & interview prep projects.',
    metaDescOnline: 'Live online PySpark training across India. Learn distributed Python transformations, window functions, performance tuning & real DE projects.',
    answer: 'PySpark training helps SQL and Python learners write scalable, clean and testable distributed data transformations on Spark.',
    related: ['Apache Spark', 'Azure Databricks', 'Python for Data Engineering', 'Delta Lake'],
    extraFaqs: [
      ['Should I learn Pandas or PySpark for Data Engineering?', 'Use Pandas for quick exploration on small datasets that fit comfortably on one laptop; learn PySpark for production pipelines processing tens of GBs or running in Databricks/Fabric.'],
      ['Why are Python UDFs discouraged in PySpark?', 'Standard Python UDFs force row-by-row serialization between JVM executors and Python processes and hide logic from Catalyst optimization — prefer built-in pyspark.sql.functions first.'],
      ['Does this course help with PySpark coding interviews?', 'Yes — includes window deduplication, anti-joins, null traps, JSON flattening, skewed joins and repartition vs coalesce drills.']
    ],
    modules: [
      m('From Pandas & SQL to PySpark DataFrames', 'Map familiar single-node operations onto distributed lazy DataFrames.', ['SparkSession setup & configs', 'Lazy transformations vs actions', 'Immutability & chaining style', 'Driver vs executor gotchas (.collect)'], 'Convert a 5-step Pandas cleaning script into clean PySpark.', 'You can think naturally in distributed DataFrames.'),
      m('Reading files & explicit StructType schemas', 'Eliminate silent data corruption from accidental schema inference.', ['CSV/JSON/Parquet read options', 'StructType & nested schemas', 'PERMISSIVE/DROPMALFORMED modes', 'Corrupt record quarantine column'], 'Ingest a dirty JSON extract splitting valid vs invalid rows cleanly.', 'You can build defensive, predictable input readers.'),
      m('Column transforms, cleaning, dates & strings', 'Use built-in pyspark.sql.functions instead of slow custom loops.', ['withColumn, selectExpr & aliases', 'when/otherwise & coalesce()', 'Dates, timestamps & timezones', 'Regex, trim, split & explode'], 'Standardize messy address, currency and timestamp fields in one pass.', 'You can write concise, optimizer-friendly PySpark code.'),
      m('Joins, semi/anti joins & broadcast hints', 'Combine large and small tables accurately without duplicate blowups or slow shuffles.', ['Inner, left, full, semi & anti joins', 'Handling duplicate column names', 'broadcast() for small dimensions', 'Detecting unexpected row multiplication'], 'Identify orphan keys using left_anti and enrich facts with broadcast join.', 'You can implement safe, fast multi-table joins.'),
      m('Aggregations & PySpark window functions', 'Solve the top real-world and interview PySpark patterns cleanly.', ['groupBy + agg multiple metrics', 'Window.partitionBy().orderBy()', 'row_number deduplication', 'lag/lead deltas & rolling sums'], 'Build latest-record dedup and month-over-month revenue growth queries.', 'You can tackle complex analytical logic in PySpark.'),
      m('UDFs vs built-ins & reusable modularity', 'Structure PySpark projects cleanly beyond messy giant notebooks.', ['Why Python UDFs hurt speed', 'Pandas UDFs overview', 'Refactoring into pure functions', 'Config-driven parameters'], 'Refactor a slow UDF into built-in functions and compare run metrics.', 'You can write clean, maintainable PySpark packages.'),
      m('Delta writes, idempotency & performance checks', 'Write repeatable outputs cleanly and diagnose slow code with explain().', ['Overwrite partition vs Delta MERGE', 'repartition vs coalesce before write', 'df.explain() plan checks', 'Data-quality assertion helpers'], 'Run a pipeline twice verifying identical row counts and clean partitions.', 'You can ship reliable, testable PySpark pipelines.'),
      m('Capstone: modular PySpark interview-ready project', 'Combine ingestion, quarantine, windows, joins, tests and performance notes.', ['Structured module layout', 'Unit & schema test checks', 'Idempotent output write', 'README with plan evidence'], 'Walk through every transform and defend your tuning decisions.', 'You have a strong PySpark project for real DE interviews.')
    ]
  },

  'Databricks': {
    summary: 'Learn the core Databricks Lakehouse platform concepts transferable across clouds (Azure, AWS, GCP). Master notebooks, clusters, Spark SQL, Delta Lake, Medallion workflows, Unity Catalog governance, Databricks SQL, Workflows orchestration and cost-efficient job design.',
    who: 'Data engineers, analytics engineers and Python/SQL professionals looking for cloud-agnostic Databricks Lakehouse proficiency.',
    prereqs: 'Basic SQL and Python familiarity. No prior Databricks or cloud admin experience needed.',
    outcomes: [
      'Navigate Databricks workspaces, compute tiers, SQL Warehouses and Workflows confidently',
      'Build governed Bronze/Silver/Gold pipelines with PySpark, Spark SQL and Delta Lake',
      'Centralize table governance, permissions and lineage with Unity Catalog concepts',
      'Optimize compute spend using ephemeral Job clusters, auto-termination and Photon awareness'
    ],
    projectTitle: 'Cloud-Agnostic Databricks Medallion Lakehouse',
    projectDesc: 'Implement a 3-layer Lakehouse pipeline using Databricks notebooks, SQL Warehouses and a scheduled multi-task Workflow, enforcing schema checks, Delta MERGE updates and governance documentation.',
    projectSteps: [['BRONZE', 'Raw Ingest', 'Schema & timestamp'], ['SILVER', 'Clean & Merge', 'Quality rules'], ['GOLD', 'SQL Warehouse', 'KPI serving'], ['GOVERN', 'Workflows', 'Catalog & alerts']],
    tools: 'Databricks · PySpark · Spark SQL · Delta Lake · Medallion Architecture · Unity Catalog · Databricks SQL · Workflows · Git Repos',
    metaDescHyd: 'Databricks training in Hyderabad: Lakehouse platform, PySpark, Delta Lake, Unity Catalog, Databricks SQL, Workflows & cost optimization labs.',
    metaDescOnline: 'Live online Databricks training across India. Master notebooks, clusters, Medallion Delta pipelines, Unity Catalog & Workflows hands-on.',
    answer: 'Databricks training covers the core Lakehouse platform — Spark, Delta Lake, Unity Catalog, SQL Warehouses and Workflows — across cloud environments.',
    related: ['Azure Databricks', 'Delta Lake', 'Medallion Architecture', 'PySpark'],
    extraFaqs: [
      ['How is Databricks different from Azure Databricks?', 'Databricks is the underlying Lakehouse platform available on AWS, Azure and GCP. This track focuses on universal platform concepts, while Azure Databricks adds deep Azure ADLS/ADF/Key Vault integration.'],
      ['What is Unity Catalog?', 'Unity Catalog is Databricks’ unified governance layer for managing permissions, auditing, lineage and discovery across tables, files and notebooks using a 3-level catalog.schema.table namespace.'],
      ['What are Databricks SQL Warehouses?', 'Dedicated SQL compute endpoints tuned for BI tools and analysts querying curated Gold Delta tables without managing Spark worker configs.']
    ],
    modules: [
      m('Databricks Lakehouse platform architecture', 'Understand workspace objects, compute choices and open-format storage.', ['Lakehouse paradigm overview', 'Workspace, repos & catalogs', 'Notebooks vs SQL vs Workflows', 'Decoupled storage & compute'], 'Map a team’s data workflows onto the right Databricks personas.', 'You can navigate Databricks like an experienced engineer.'),
      m('Compute options & cost discipline', 'Match cluster types to workloads so cloud bills stay predictable.', ['All-purpose vs Job clusters', 'Serverless & SQL Warehouses', 'Auto-scaling & auto-termination', 'Single-node vs multi-node'], 'Choose cluster specs and auto-stop policies for 4 workload types.', 'You can control Databricks compute costs proactively.'),
      m('Notebooks, magic commands & Git Repos', 'Work cleanly across Python, SQL and Markdown with proper version control.', ['Magic commands (%sql, %python, %md)', 'Widgets for parameterization', 'Git folders & branching flow', 'Modular helper imports'], 'Refactor hardcoded notebook constants into reusable widgets and Git code.', 'You can collaborate cleanly without overwriting teammates’ work.'),
      m('Delta Lake ingestion & transformation', 'Build dependable Bronze and Silver tables using open transactional storage.', ['Managed vs external tables', 'Schema enforcement & evolution', 'Idempotent MERGE patterns', 'Incremental file ingestion'], 'Implement Bronze→Silver deduplication with Delta MERGE.', 'You can engineer reliable lakehouse transformations.'),
      m('Unity Catalog & data governance', 'Centralize security, ownership and lineage cleanly across teams.', ['catalog.schema.table hierarchy', 'Least-privilege GRANT/REVOKE', 'Data lineage & audit logs', 'External locations & credentials'], 'Design a Unity Catalog layout for dev, staging and prod domains.', 'You can govern enterprise tables with confidence.'),
      m('Databricks SQL & Gold serving', 'Deliver fast KPIs and analytical views directly over curated Delta tables.', ['SQL Warehouse sizing basics', 'Materialized views & aggregations', 'Connecting BI consumers', 'Query history inspection'], 'Publish a Gold dimensional view and inspect query execution stats.', 'You can serve analysts directly from the Lakehouse.'),
      m('Workflows orchestration & monitoring', 'Turn interactive notebooks into reliable, alerted production DAGs.', ['Multi-task Workflow dependencies', 'Task values & parameter passing', 'Retries, timeouts & alerts', 'Repair-run recovery flow'], 'Schedule a 3-task Bronze→Silver→Gold Workflow and test repair runs.', 'You can operate automated Databricks pipelines reliably.'),
      m('Capstone: governed Databricks lakehouse', 'Deliver a documented, multi-task Lakehouse pipeline with catalog and cost notes.', ['3-layer Delta pipeline', 'Catalog security matrix', 'Workflow alert config', 'Cost & tuning review'], 'Walk through lineage, failure replay and compute choices.', 'You can deliver Databricks projects across any major cloud.')
    ]
  },

  'Delta Lake': {
    summary: 'Master the open transactional table layer powering modern lakehouses (Databricks, Microsoft Fabric OneLake, Spark). Learn _delta_log internals, ACID guarantees, MERGE upserts, schema enforcement vs evolution, Time Travel, OPTIMIZE compaction, Liquid Clustering/Z-ORDER, VACUUM and CDF.',
    who: 'Data engineers building Bronze/Silver/Gold lakehouses on Databricks, Azure or Microsoft Fabric.',
    prereqs: 'Basic familiarity with Parquet/CSV files and SQL or PySpark DataFrames.',
    outcomes: [
      'Explain how _delta_log delivers ACID transactions, snapshots and concurrency over object storage',
      'Implement safe incremental MERGE upserts, deletes and Change Data Feed (CDF) patterns',
      'Manage schema drift deliberately using enforcement, evolution and explicit contracts',
      'Optimize table speed and storage bills with OPTIMIZE, Z-ORDER/Liquid Clustering and VACUUM'
    ],
    projectTitle: 'ACID Delta Lake Lifecycle & Maintenance Lab',
    projectDesc: 'Create a transactional Delta table over sample orders, run updates/deletes/merges, inspect _delta_log JSON commits, roll back a bad load via Time Travel, fix fragmented small files with OPTIMIZE and configure safe VACUUM retention.',
    projectSteps: [['COMMIT', '_delta_log', 'ACID snapshots'], ['MERGE', 'Upserts & CDF', 'Incremental state'], ['EVOLVE', 'Schema Rules', 'Drift guardrails'], ['MAINTAIN', 'Optimize', 'Compact & Vacuum']],
    tools: 'Delta Lake · _delta_log · Parquet · ACID MERGE · Time Travel · Schema Evolution · OPTIMIZE · Z-ORDER · Liquid Clustering · VACUUM · CDF',
    metaDescHyd: 'Delta Lake training in Hyderabad: ACID transactions, _delta_log internals, MERGE upserts, Time Travel, schema evolution, OPTIMIZE & VACUUM labs.',
    metaDescOnline: 'Live online Delta Lake course across India. Master transactional lakehouse tables for Databricks, Spark & Microsoft Fabric OneLake.',
    answer: 'Delta Lake training explains how open transactional storage brings ACID reliability, versioning, schema safety and speed to cloud data lakes.',
    related: ['Lakehouse Architecture', 'Medallion Architecture', 'Databricks', 'Fabric Lakehouse'],
    extraFaqs: [
      ['What problems does Delta Lake solve compared to raw Parquet?', 'Raw Parquet lacks ACID commits, concurrent writer safety, row-level UPDATE/DELETE/MERGE, schema enforcement and atomic rollback — Delta Lake adds all of these via a lightweight JSON transaction log.'],
      ['Is VACUUM safe to run immediately?', 'No — running VACUUM with very short retention can break active readers and permanently delete older Parquet files needed for Time Travel rollbacks. Always respect retention policies.'],
      ['Does Microsoft Fabric use Delta Lake?', 'Yes — managed Fabric Lakehouse and Warehouse tables store data in open Delta Parquet format natively inside OneLake.']
    ],
    modules: [
      m('Why raw Parquet fails & Delta Lake architecture', 'See exactly how Delta transforms object storage into reliable tables.', ['Raw data lake pain points', 'Parquet files + _delta_log', 'Snapshot isolation & ACID', 'Open format interoperability'], 'Inspect _delta_log JSON entries created by insert and update commits.', 'You understand Delta internals instead of treating it as magic.'),
      m('Creating, reading & writing Delta tables', 'Start cleanly with managed vs external paths and proper write semantics.', ['Managed vs path-based tables', 'Append, overwrite & replaceWhere', 'Data skipping via file stats', 'Partition design rules'], 'Overwrite a single date partition without touching other historical dates.', 'You can write safe, targeted Delta updates.'),
      m('ACID UPDATE, DELETE & incremental MERGE', 'Keep Silver and SCD tables exact even with late updates and reruns.', ['UPDATE & DELETE under the hood', 'Idempotent MERGE conditions', 'SCD Type 2 via Delta MERGE', 'Handling duplicate source keys'], 'Implement a full incremental MERGE handling insert, update and delete.', 'You can engineer rock-solid incremental lakehouse tables.'),
      m('Schema enforcement vs schema evolution', 'Stop broken upstream feeds while evolving legitimate new columns cleanly.', ['Why enforcement protects Silver', 'mergeSchema vs overwriteSchema', 'Column mapping & renames', 'Quarantining unexpected drift'], 'Test a rejected bad type change vs an approved additive column.', 'You can manage upstream schema changes safely.'),
      m('Time Travel, history & rollback recovery', 'Recover calmly from accidental overwrites and audit historical snapshots.', ['DESCRIBE HISTORY & versions', 'Querying by versionAsOf / timestampAsOf', 'RESTORE TABLE recovery', 'Audit & reproducibility uses'], 'Simulate a corrupted overwrite and restore the exact prior snapshot.', 'You can recover broken tables in seconds.'),
      m('Small files, OPTIMIZE, Z-ORDER & Liquid Clustering', 'Keep read latency consistently low as tables grow into terabytes.', ['Small-file metadata overhead', 'OPTIMIZE bin-compaction', 'Z-ORDER vs Liquid Clustering', 'V-Order in Microsoft Fabric'], 'Compact 100 tiny files and measure file count reduction.', 'You can prevent slow BI and SQL scans proactively.'),
      m('VACUUM, retention & Change Data Feed (CDF)', 'Control storage bills safely and emit downstream incremental changes.', ['VACUUM safety & retention limits', 'Time-travel vs storage cost', 'Enabling Change Data Feed', 'Downstream Silver→Gold deltas'], 'Read only changed rows between versions 2 and 4 using CDF.', 'You can optimize both storage spend and incremental flow.'),
      m('Capstone: production Delta table runbook', 'Combine MERGE, schema checks, Time Travel recovery, compaction and VACUUM policy.', ['Full commit history demo', 'Recovery test evidence', 'Maintenance schedule design', 'Cross-platform Fabric/Databricks note'], 'Defend your retention, clustering and schema rules clearly.', 'You can own Delta Lake standards on modern data platforms.')
    ]
  },

  'Medallion Architecture': {
    summary: 'Design clean, auditable multi-hop data platforms using Medallion Architecture (Bronze, Silver, Gold). Define crisp responsibilities, data contracts, quarantine zones, incremental promotion rules, quality gates, PII governance and serving layers across Azure, Databricks and Microsoft Fabric.',
    who: 'Data engineers, analytics engineers, solution architects and teams organizing messy raw lakes into trustworthy analytics products.',
    prereqs: 'Basic familiarity with ETL/ELT, SQL and cloud storage or lakehouse concepts.',
    outcomes: [
      'Define strict, unambiguous responsibilities and SLAs for Bronze, Silver and Gold layers',
      'Design immutable Bronze landing patterns supporting full replay without hitting source apps',
      'Build Silver cleansing, deduplication, PII masking and quarantine workflows',
      'Model consumption-ready Gold star schemas and data-quality monitoring dashboards'
    ],
    projectTitle: '3-Layer Medallion Data Platform Contract & Build',
    projectDesc: 'Design and build Bronze (raw + metadata), Silver (typed, deduplicated, PII-masked + quarantine) and Gold (star-schema KPIs) layers for a multi-source dataset with documented data contracts and replay tests.',
    projectSteps: [['BRONZE', 'Raw History', 'Append + metadata'], ['SILVER', 'Trusted Core', 'Clean + dedup + mask'], ['GOLD', 'Data Product', 'Star schema KPIs'], ['QUALITY', 'Audit Gates', 'Quarantine & alerts']],
    tools: 'Medallion Architecture · Bronze/Silver/Gold · Delta Lake · Data Contracts · Quarantine Pattern · Quality Checks · Databricks · Microsoft Fabric',
    metaDescHyd: 'Medallion Architecture training in Hyderabad: Bronze, Silver & Gold lakehouse layers, data contracts, quarantine, PII masking & replay design.',
    metaDescOnline: 'Live online Medallion Architecture course across India. Build clean Bronze/Silver/Gold data products on Databricks, Azure & Microsoft Fabric.',
    answer: 'Medallion Architecture organizes lakehouse data progressively across Bronze (raw), Silver (validated) and Gold (business-ready) layers.',
    related: ['Lakehouse Architecture', 'Delta Lake', 'ETL and ELT', 'Fabric Lakehouse'],
    extraFaqs: [
      ['Should Gold tables always be physical copies or can they be views?', 'Materialize heavily joined or high-concurrency KPI tables physically for fast BI performance; lightweight filters or projections can remain SQL views to cut duplication.'],
      ['Is it okay to skip straight from Bronze to Gold?', 'Only for rare throwaway ad-hoc exploration. Skipping Silver creates duplicated cleaning logic across reports and brittle numbers whenever definitions change.'],
      ['Where should PII masking happen?', 'Restrict raw PII strictly in Bronze, and apply hashing, tokenization or masking during Bronze→Silver promotion so most analysts never touch raw sensitive fields.']
    ],
    modules: [
      m('Why multi-hop architecture beats spaghetti ETL', 'Understand progressive refinement, clear ownership and safe replayability.', ['Single-table vs layered design', 'Bronze, Silver & Gold contracts', 'Data swamps & failure modes', 'Mapping layers to teams'], 'Audit a messy flat pipeline and redraw it cleanly in 3 layers.', 'You can explain the business value of Medallion clearly.'),
      m('Bronze layer: immutable raw history', 'Capture source truth faithfully with metadata for debugging and reprocessing.', ['Append-only landing philosophy', 'Metadata columns (ingest_ts, source)', 'Partitioning & retention rules', 'Avoiding premature transforms'], 'Design a Bronze table retaining raw JSON alongside audit metadata.', 'You can replay history safely without touching source databases.'),
      m('Silver layer: cleaning, conformance & dedup', 'Turn inconsistent extracts into reliable, enterprise-wide conformed entities.', ['Explicit typing & null rules', 'Window deduplication & MERGE', 'Joining master/reference keys', 'Conformed naming standards'], 'Promote raw events into a clean, deduplicated Silver table.', 'You can build one trustworthy source of entity truth.'),
      m('Data contracts, quality gates & quarantine', 'Catch bad data explicitly instead of letting silent corruption hit dashboards.', ['Schema & range expectations', 'Uniqueness & referential checks', 'Quarantine/dead-letter tables', 'Alert vs halt decision rules'], 'Route malformed records into quarantine while keeping good rows flowing.', 'You can make quality issues visible and recoverable.'),
      m('PII governance, masking & security boundaries', 'Separate sensitive raw access cleanly from broad business analytics.', ['Layer-by-layer access matrix', 'Hashing/masking in Bronze→Silver', 'Workspace/catalog isolation', 'GDPR/retention deletion flow'], 'Document role permissions across Bronze, Silver and Gold zones.', 'You can protect sensitive customer data architecturally.'),
      m('Gold layer: star schemas & domain products', 'Shape curated tables around real consumer questions and BI speed.', ['Aggregates vs dimensional facts', 'KPI definition consistency', 'Physical tables vs logical views', 'Direct Lake / BI readiness'], 'Design a Gold star schema serving two executive questions cleanly.', 'You can deliver intuitive, fast business data products.'),
      m('Incremental propagation & full replay testing', 'Move deltas efficiently from Bronze→Silver→Gold while surviving bugs.', ['Change tracking / watermarks', 'Rebuilding Gold from Silver', 'Rebuilding Silver from Bronze', 'Orchestration dependencies'], 'Fix a simulated logic bug and replay affected Silver+Gold slices.', 'You can evolve business rules with zero panic.'),
      m('Capstone: Medallion specification & demo', 'Present data contracts, quality gates, PII matrix and replay proof.', ['Architecture diagram', '3-layer contract docs', 'Quality & quarantine evidence', 'Cost/freshness tradeoffs'], 'Defend layer boundaries and explain when to add or skip sub-layers.', 'You can architect Medallion platforms across Azure and Fabric.')
    ]
  },

  'Lakehouse Architecture': {
    summary: 'Design complete cloud Lakehouse architectures uniting the openness of data lakes with the governance, ACID reliability and SQL speed of data warehouses. Evaluate open table formats, decoupled storage/compute, unified governance, streaming+batch convergence and BI serving across Azure, Databricks and Fabric.',
    who: 'Senior data engineers, aspiring data architects, ETL leads and teams modernizing legacy warehouses into unified cloud lakehouses.',
    prereqs: 'Familiarity with databases, data lakes and basic ETL/ELT concepts.',
    outcomes: [
      'Compare Data Warehouse vs Data Lake vs Lakehouse architectures accurately using workload criteria',
      'Select decoupled storage, open table formats, compute engines and catalog governance coherently',
      'Design unified batch + streaming ingestion feeding SQL, BI and ML consumers from one copy',
      'Evaluate total cost, lock-in, migration sequencing and security tradeoffs objectively'
    ],
    projectTitle: 'Enterprise Lakehouse Architecture Blueprint',
    projectDesc: 'Produce a complete architecture decision record (ADR) and blueprint covering sources, ingestion, storage/Delta format, compute sizing, catalog security, batch+stream convergence, serving modes and cost controls.',
    projectSteps: [['COMPARE', 'ADR Tradeoffs', 'Lake vs DW vs LH'], ['STACK', 'Open Formats', 'Delta / Parquet'], ['UNIFY', 'Batch + Stream', 'Single data copy'], ['GOVERN', 'Catalog + Cost', 'Access & SLAs']],
    tools: 'Lakehouse Architecture · Open Table Formats (Delta/Iceberg) · ADLS Gen2 / OneLake · Spark · SQL Warehouses · Unity Catalog · Direct Lake · ADRs',
    metaDescHyd: 'Lakehouse Architecture training in Hyderabad: Data Lake vs Warehouse, Delta/open formats, decoupled compute, governance, cost & Azure/Fabric design.',
    metaDescOnline: 'Live online Lakehouse Architecture course across India. Design scalable, governed cloud lakehouses across Databricks, Azure & Microsoft Fabric.',
    answer: 'Lakehouse Architecture training teaches how to design unified, open-format platforms that serve SQL, BI, data science and streaming from governed storage.',
    related: ['Medallion Architecture', 'Delta Lake', 'Data Warehousing', 'Fabric Lakehouse'],
    extraFaqs: [
      ['What defines a true Lakehouse vs just a data lake?', 'ACID transactions, schema enforcement, fine-grained governance, fast SQL/BI performance and open table formats (like Delta Lake or Iceberg) directly over low-cost cloud object storage.'],
      ['Does a Lakehouse replace every relational database?', 'No — operational OLTP systems remain in transactional databases (like Azure SQL); the Lakehouse replaces fragmented analytical staging/duplication stacks.'],
      ['Should I learn Delta Lake or Apache Iceberg?', 'Mastering one open table format deeply (like Delta Lake across Databricks & Fabric) teaches the core metadata/ACID/compaction concepts transferable directly to Iceberg.']
    ],
    modules: [
      m('Evolution: Warehouse → Data Lake → Lakehouse', 'Understand why previous generations created silos and duplicate costs.', ['Warehouse strengths & limits', 'Data lake flexibility & swamp risks', 'Core Lakehouse pillars', 'When simpler stacks suffice'], 'Write an ADR comparing Warehouse vs Lakehouse for a real scenario.', 'You can justify modernization choices objectively.'),
      m('Storage & open table format strategy', 'Avoid lock-in using columnar open formats with transactional metadata.', ['Parquet, Delta Lake & Iceberg overview', 'Single copy serving many engines', 'OneLake & ADLS Gen2 patterns', 'Shortcut / zero-copy federation'], 'Evaluate vendor lock-in and engine compatibility for open formats.', 'You can design future-proof storage foundations.'),
      m('Decoupled compute & multi-engine workloads', 'Run SQL, Spark, streaming and ML safely over shared data without interference.', ['Batch Spark vs SQL warehouses', 'Elastic auto-scaling & isolation', 'Resource contention management', 'Capacity vs pay-per-query models'], 'Assign 5 team workloads to isolated, right-sized compute pools.', 'You can keep competing teams fast and independent.'),
      m('Unified batch & streaming convergence', 'Feed fresh operational views and deep historical analytics consistently.', ['Lambda vs Kappa patterns', 'Unifying Bronze/Silver streams', 'Late data & backfill handling', 'Freshness SLA budgeting'], 'Design one architecture serving both 5-minute ops and nightly finance.', 'You can simplify complex dual-pipeline stacks.'),
      m('Centralized catalog, security & compliance', 'Govern tables, files, columns and lineage from one policy control plane.', ['Unity Catalog / Purview / OneLake', 'RBAC, ABAC, RLS & CLS', 'Data lineage & discoverability', 'Retention & deletion compliance'], 'Create a unified access and audit blueprint across 3 domains.', 'You can pass enterprise security architecture reviews.'),
      m('Serving SQL, BI & ML consumers', 'Deliver high-speed analytical access without fragile scheduled copies.', ['Direct Lake vs Import vs Query', 'Semantic layer governance', 'Feature tables & ML access', 'Caching & performance SLAs'], 'Map consumer patterns eliminating redundant downstream extracts.', 'You can maximize business value per stored byte.'),
      m('FinOps, monitoring & phased migration', 'Control runaway cloud spend and modernize legacy pipelines safely.', ['Storage vs compute vs egress cost', 'Observability & SLA tracking', 'Strangler-fig migration sequence', 'Decommissioning legacy silos'], 'Plan a 3-phase migration from legacy ETL without downtime.', 'You can execute realistic Lakehouse rollouts.'),
      m('Capstone: full Lakehouse ADR & presentation', 'Defend a complete, vendor-aware Lakehouse architecture before peer review.', ['Context & requirements', 'Logical & physical diagram', 'Security & FinOps guardrails', 'Tradeoffs & risks register'], 'Present end-to-end rationale clearly to technical & business leads.', 'You can step confidently into Lakehouse architect conversations.')
    ]
  },

  'ETL and ELT': {
    summary: 'Master modern data movement and transformation patterns with clarity. Compare classic ETL vs cloud ELT and hybrid EtLT, build incremental loading strategies (watermarks, CDC, SCD), design idempotent backfills, handle schema drift, enforce data quality and pick the right tool for every workload.',
    who: 'Beginners in data engineering, SQL/BI analysts, legacy ETL developers transitioning to cloud lakes and anyone preparing for DE interviews.',
    prereqs: 'Basic familiarity with databases, tables, files and simple SQL queries.',
    outcomes: [
      'Choose confidently between ETL, ELT and hybrid EtLT based on privacy, latency and compute',
      'Implement full, incremental, watermark, CDC and SCD Type 1/2 loading patterns safely',
      'Guarantee idempotency so reruns and historical backfills never duplicate records',
      'Handle schema evolution, bad rows and reconciliation audits cleanly across pipelines'
    ],
    projectTitle: 'Incremental ELT & Hybrid EtLT Pipeline Lab',
    projectDesc: 'Implement an ingestion-to-curated workflow masking sensitive fields pre-load (EtLT), keeping raw history in staging, running SQL/Spark transformations post-load, testing duplicate-free reruns and validating reconciliation counts.',
    projectSteps: [['EXTRACT', 'Sources & PII', 'Pre-load checks'], ['LOAD', 'Raw Staging', 'Immutable history'], ['TRANSFORM', 'SQL / Spark', 'Incremental & SCD'], ['VERIFY', 'Reconcile', 'Zero duplicates']],
    tools: 'ETL / ELT / EtLT · Watermarks · CDC Concepts · SCD Type 1 & 2 · Idempotency · Schema Drift · SQL / PySpark · ADF / Fabric',
    metaDescHyd: 'ETL and ELT training in Hyderabad: cloud ELT vs ETL, hybrid EtLT, incremental loads, watermarks, CDC, SCD Type 2, idempotency & reconciliation labs.',
    metaDescOnline: 'Live online ETL & ELT training across India. Master incremental loading, CDC, SCD Type 2, schema drift & modern cloud pipeline patterns.',
    answer: 'ETL and ELT training develops the core extraction, loading, transformation, incremental-sync and reliability instincts behind every data pipeline.',
    related: ['Data Pipelines', 'Azure Data Factory', 'Medallion Architecture', 'Data Warehousing'],
    extraFaqs: [
      ['Is ELT completely replacing ETL?', 'No — ELT fits scalable cloud warehouses and lakehouses, while ETL/EtLT remains essential when PII must be masked before landing or destinations are constrained.'],
      ['What does idempotent mean in ETL/ELT?', 'Running the exact same pipeline slice multiple times produces the exact same target state — zero accidental duplicate rows or drifting totals.'],
      ['What is CDC (Change Data Capture)? ' , 'CDC captures inserts, updates and deletes straight from database transaction logs so downstream pipelines sync near-real-time changes including hard deletes.']
    ],
    modules: [
      m('ETL vs ELT vs hybrid EtLT explained', 'Evaluate transformation placement using real constraints instead of buzzwords.', ['Classic ETL architecture', 'Cloud ELT advantages', 'Hybrid EtLT for PII masking', 'Destination & cost factors'], 'Classify 6 real scenarios into ETL, ELT or EtLT with justification.', 'You can choose the right movement pattern every time.'),
      m('Extraction strategies & source politeness', 'Pull reliable data from databases, APIs and files without hurting source apps.', ['Full snapshots vs delta extracts', 'API pagination & rate limits', 'Read replicas & batch sizing', 'Source data contracts'], 'Design a safe extract plan for a busy transactional database.', 'You can protect operational systems during ingestion.'),
      m('Incremental loading: watermarks & CDC', 'Stop wasting hours reloading unchanged historical records every night.', ['Date/ID watermark columns', 'Soft deletes vs hard deletes', 'CDC log-based sync overview', 'Late-arriving records handling'], 'Implement a watermark filter capturing updates across two days.', 'You can design fast, accurate incremental syncs.'),
      m('Idempotency, reruns & backfill patterns', 'Make failure recovery boring instead of stressful manual cleanup.', ['Append vs overwrite-slice vs MERGE', 'Handling double-triggered runs', 'Historical backfill strategies', 'Atomic swap/commit patterns'], 'Run the same date window twice and prove row counts match exactly.', 'You can build pipelines operators trust blindly.'),
      m('Transformation logic & SCD modeling', 'Clean data consistently and track changing business attributes accurately.', ['Type conversion & standardization', 'Deduplication tie-breakers', 'SCD Type 1 vs Type 2 loads', 'Referential integrity checks'], 'Build an SCD Type 2 transform preserving full attribute history.', 'You can model historical changes cleanly.'),
      m('Schema drift & bad-record handling', 'Survive unexpected upstream column changes without silent corruption.', ['Additive vs breaking schema changes', 'Explicit schema validation', 'Dead-letter / quarantine routing', 'Alerting data producers'], 'Simulate a renamed column and document the controlled recovery path.', 'You can handle real-world messy feeds resiliently.'),
      m('Reconciliation, observability & SLA tracking', 'Prove every load arrived complete, accurate and on time.', ['Source-vs-target count & sum checks', 'Null/freshness thresholds', 'Audit log tables', 'Pipeline SLA dashboards'], 'Build a reconciliation query verifying loaded revenue matches source.', 'You can catch silent data bugs before executives do.'),
      m('Capstone: end-to-end EtLT pipeline brief', 'Deliver a runnable incremental load, reconciliation audit and failure runbook.', ['Source contract & PII masking', 'Watermark + SCD2 logic', 'Replay verification', 'Tool mapping (ADF/Fabric/Spark)'], 'Present tradeoffs and walk through one forced-failure recovery.', 'You understand ETL & ELT at a true production level.')
    ]
  },

  'Distributed Data Processing': {
    summary: 'Build rock-solid distributed systems intuition for big data engineering. Understand horizontal scaling, partitioning, hashing, shuffles, replication, fault tolerance, data skew, consistency tradeoffs, batch vs stream execution and sizing clusters intelligently across Spark and cloud data platforms.',
    who: 'Software engineers moving into Big Data, Spark/PySpark learners wanting deeper internals and candidates preparing for senior Data Engineering system-design rounds.',
    prereqs: 'Basic programming logic and familiarity with files, databases or SQL queries.',
    outcomes: [
      'Explain scale-up vs scale-out, partitioning, replication and coordinator/worker execution clearly',
      'Diagnose network shuffles, stragglers, data skew and serialization overhead systematically',
      'Apply fault-tolerance primitives (lineage, checkpoints, idempotency, retries) in distributed jobs',
      'Compare batch, micro-batch and continuous streaming tradeoffs during architecture interviews'
    ],
    projectTitle: 'Distributed Processing Design & Skew Diagnosis Exercise',
    projectDesc: 'Model a high-volume processing workflow comparing partition strategies, simulating a skewed hot-key workload, quantifying shuffle bytes and straggler impact, and designing a fault-tolerant, horizontally scalable architecture.',
    projectSteps: [['SCALE', 'Partitions', 'Hash vs Range'], ['MOVE', 'Shuffles', 'Network cost'], ['SURVIVE', 'Faults', 'Retries & state'], ['BALANCE', 'Hot Keys', 'Salting & AQE']],
    tools: 'Distributed Systems Concepts · Partitioning · Hashing · Shuffle Mechanics · MapReduce / Spark DAGs · Skew Mitigation · Streaming Watermarks · Fault Tolerance',
    metaDescHyd: 'Distributed Data Processing training in Hyderabad: partitioning, shuffles, skew, fault tolerance, batch vs streaming & system design for data engineers.',
    metaDescOnline: 'Live online Distributed Data Processing course across India. Master scale-out fundamentals, hot keys, shuffles, consistency & Spark internals.',
    answer: 'Distributed Data Processing training develops the core systems thinking behind Spark, Databricks, Fabric and scalable cloud data pipelines.',
    related: ['Apache Spark', 'PySpark', 'Lakehouse Architecture', 'Data Pipelines'],
    extraFaqs: [
      ['Why learn distributed concepts separately from Spark syntax?', 'Syntax changes between tools, while partitioning, hot keys, network shuffles, fault tolerance and stragglers appear identically in Spark, Trino, BigQuery, Synapse and Fabric.'],
      ['Is this helpful for Data Engineering system-design interviews?', 'Yes — it directly prepares you to estimate data size, pick partition strategies, diagnose stragglers and explain fault recovery clearly.'],
      ['Do I need heavy distributed systems theory or math?', 'No — every concept is taught with practical data-engineering examples, numbers and relatable pipeline scenarios.']
    ],
    modules: [
      m('Vertical vs horizontal scaling & worker topology', 'Understand when one big machine beats a cluster — and when scale-out wins.', ['Compute/memory/IO bottlenecks', 'Coordinator vs worker architecture', 'Parallelism overhead reality', 'Cloud object storage separation'], 'Estimate when to use single-node Python/SQL vs a distributed cluster.', 'You stop over-engineering small jobs and under-sizing big ones.'),
      m('Data partitioning & hashing strategies', 'Split terabytes evenly so every worker stays productive without hot spots.', ['Hash vs range vs round-robin', 'Data locality & split sizes', 'Composite partition keys', 'Over-partitioning overhead'], 'Compare partition balance across 3 candidate keys on skewed sales logs.', 'You can choose partition keys that scale cleanly.'),
      m('Map/Reduce, DAGs & shuffle mechanics', 'See why moving bytes across the network dominates big-data runtime.', ['Map-side combiners & reductions', 'Wide shuffles & serialization', 'Disk spill when RAM fills', 'Pipeline-stage fusion'], 'Trace shuffle volume for two equivalent aggregation implementations.', 'You can minimize expensive network traffic in code.'),
      m('Data skew, hot keys & stragglers', 'Fix the classic “99% done for 45 minutes” distributed job problem.', ['Identifying hot keys & NULL skew', 'Salting techniques & tradeoffs', 'Broadcast/map-side joins', 'Adaptive execution rebalancing'], 'Design a salting fix for a giant default-key join scenario.', 'You can eliminate straggler bottlenecks systematically.'),
      m('Fault tolerance, lineage & idempotent retries', 'Assume machines crash mid-job and design outputs that stay exact.', ['Task re-execution & speculation', 'RDD/DAG lineage vs checkpoints', 'At-least-once vs exactly-once', 'Atomic commit markers'], 'Trace recovery when worker #4 dies 70% through a nightly write.', 'You can reason rigorously about failure safety.'),
      m('Serialization, memory & columnar execution', 'Understand why formats and vectorized execution dramatically change speed.', ['Row vs columnar memory layouts', 'JVM/Python serialization cost', 'Vectorized batch processing', 'Compression vs CPU tradeoffs'], 'Compare throughput of row UDFs vs columnar built-in transforms.', 'You can spot hidden CPU and serialization taxes immediately.'),
      m('Batch, micro-batch & continuous streaming', 'Choose the simplest processing model meeting real business latency.', ['Bounded vs unbounded datasets', 'Event time, watermarks & state', 'Out-of-order data handling', 'Backpressure & checkpoint sizing'], 'Pick batch vs micro-batch vs streaming for 4 concrete SLAs.', 'You can defend streaming architecture decisions credibly.'),
      m('Capstone: system-design capacity & failure review', 'Walk through a 10 TB/day design covering partitions, shuffles, faults and cost.', ['Back-of-envelope sizing', 'Partition & shuffle map', 'Failure recovery plan', 'Latency/cost tradeoffs'], 'Present a calm, structured DE system-design solution.', 'You are ready for mid- and senior-level DE architecture rounds.')
    ]
  }
};
