// Unique course profiles and 8-module syllabi for Core Data Engineering (9 courses).
const m = (title, overview, topics, lab, outcome) => ({ title, overview, topics, lab, outcome });

export const coreDeCourses = {
  'SQL': {
    summary: 'Build rock-solid relational SQL foundations for data engineering and analytics. Master SELECT filtering, joins, NULL traps, GROUP BY/HAVING, subqueries, CTEs, CASE expressions, date/string cleaning, basic DDL/DML and practical reconciliation queries using realistic business datasets.',
    who: 'Absolute beginners, fresh graduates, non-CS career switchers and aspiring data analysts or data engineers starting from day one.',
    prereqs: 'None — basic computer literacy is all you need.',
    outcomes: [
      'Write clean, accurate SQL queries using filters, sorting, joins, grouping and CASE logic',
      'Spot and prevent classic NULL, duplicate-row and wrong-join-type bugs before shipping numbers',
      'Structure multi-step logic readably using subqueries and Common Table Expressions (CTEs)',
      'Create tables, enforce keys/constraints and run data reconciliation audits confidently'
    ],
    projectTitle: 'E-Commerce SQL Analytics & Data Reconciliation Suite',
    projectDesc: 'Load relational orders, customers, products and payments tables, write 15+ business and data-quality queries (revenue, repeat buyers, orphan keys, duplicates, NULL checks) and organize them as clean documented SQL scripts.',
    projectSteps: [['SCHEMA', 'Create Tables', 'Keys & types'], ['JOIN', 'Combine Data', 'Inner / Left / Anti'], ['SUMMARIZE', 'Group & CTE', 'KPIs & buckets'], ['AUDIT', 'Reconcile', 'Duplicates & NULLs']],
    tools: 'SQL · Joins · CTEs · Subqueries · GROUP BY · NULL Handling · DDL/DML · Data Quality Queries',
    metaDescHyd: 'SQL training in Hyderabad for data engineering & analytics: joins, GROUP BY, CTEs, subqueries, NULL handling, DDL/DML & hands-on query labs.',
    metaDescOnline: 'Live online SQL training across India for beginners and career switchers. Master joins, CTEs, grouping, reconciliation & interview SQL practice.',
    answer: 'SQL training builds the foundational querying, joining, aggregation and data-validation skills required in every data role.',
    related: ['Advanced SQL', 'Data Modelling', 'Python for Data Engineering', 'Azure SQL Database'],
    extraFaqs: [
      ['Do I need coding experience to learn SQL?', 'No — SQL reads close to plain English and is the best first technical skill for data engineering and analytics careers.'],
      ['Which SQL dialect does this course teach?', 'Standard ANSI SQL patterns that transfer directly across SQL Server/Azure SQL, PostgreSQL, MySQL, Databricks Spark SQL and Microsoft Fabric Warehouse.'],
      ['What comes after basic SQL?', 'Move into Advanced SQL (window functions, query plans, tuning), Data Modelling and Python for Data Engineering.']
    ],
    modules: [
      m('Relational databases & SQL basics', 'Understand tables, rows, columns, keys and writing your first reliable queries.', ['Tables, primary & foreign keys', 'SELECT, DISTINCT & aliasing', 'WHERE filtering & operators', 'ORDER BY & TOP/LIMIT'], 'Write 10 focused retrieval queries over a sample retail database.', 'You can query and filter relational tables accurately.'),
      m('Data types, NULL traps & string/date basics', 'Avoid silent wrong totals caused by NULLs, bad strings and messy dates.', ['Numeric, text & date types', 'IS NULL vs = NULL traps', 'COALESCE & type casting', 'TRIM, LOWER, CONCAT & dates'], 'Clean inconsistent customer emails, spaces and NULL amounts.', 'You handle real-world dirty columns safely.'),
      m('Mastering SQL joins accurately', 'Combine multiple tables cleanly without losing rows or creating fan-out duplicates.', ['INNER, LEFT, RIGHT & FULL JOIN', 'Self-joins & cross-joins', 'Finding unmatched rows (LEFT JOIN IS NULL)', 'Spotting join multiplication'], 'Join orders, customers and payments while verifying row-count parity.', 'You pick the exact right join type every time.'),
      m('Aggregations, GROUP BY & HAVING', 'Summarize raw transactions accurately into trustworthy business metrics.', ['COUNT(*) vs COUNT(col)', 'SUM, AVG, MIN & MAX', 'GROUP BY rules & pitfalls', 'WHERE vs HAVING filtering'], 'Build monthly revenue and active-customer KPI summary queries.', 'You can aggregate data without miscounting NULLs or groups.'),
      m('CASE expressions & business segmentation', 'Encode readable conditional logic and buckets right inside SQL queries.', ['Searched vs simple CASE', 'Conditional sums & pivot-style counts', 'Null-safe ratios (NULLIF)', 'Bucket labeling'], 'Segment customers into high/medium/low spend tiers safely.', 'You can express business rules clearly in SQL.'),
      m('Subqueries & Common Table Expressions (CTEs)', 'Break complex multi-step questions into clean, debuggable blocks.', ['Scalar & IN/EXISTS subqueries', 'Correlated subquery basics', 'Readable chained WITH CTEs', 'EXISTS vs IN with NULLs'], 'Refactor a messy nested query into 3 crisp, readable CTEs.', 'Your SQL becomes easy for teammates and interviewers to read.'),
      m('DDL, DML, constraints & safe updates', 'Create clean tables, insert/update safely and protect integrity with constraints.', ['CREATE/ALTER/DROP basics', 'INSERT, UPDATE, DELETE safety', 'PRIMARY/UNIQUE/FOREIGN/CHECK', 'Always preview with SELECT first'], 'Create a normalized 4-table schema with sample inserts and constraints.', 'You can manage tables and data safely without accidents.'),
      m('Capstone: SQL business & data-quality suite', 'Deliver 15 verified queries covering KPIs, anomalies and reconciliation audits.', ['Duplicate & orphan key checks', 'Revenue & retention queries', 'Formatted SQL file structure', 'Interview practice drills'], 'Present verified answers and explain every join and NULL choice.', 'You are ready for entry-level SQL screens and Advanced SQL.')
    ]
  },

  'Advanced SQL': {
    summary: 'Level up from basic queries to interview-winning, production-grade SQL. Master window functions (ROW_NUMBER, RANK, LAG/LEAD, framing), recursive CTEs, MERGE upserts, SCD Type 2 queries, gaps-and-islands problems, indexing, execution plans, SARGability and performance tuning.',
    who: 'SQL developers, data analysts, BI engineers and Data Engineers preparing for tough technical coding rounds and large-table optimization.',
    prereqs: 'Comfortable with basic SQL (JOINs, GROUP BY, HAVING, CASE, simple CTEs).',
    outcomes: [
      'Solve complex deduplication, ranking, rolling-metric and gaps-and-islands problems with windows',
      'Write idempotent MERGE upserts and SCD Type 2 SQL transformations reliably',
      'Read execution plans and rewrite non-SARGable queries to cut scans and runtime',
      'Handle recursive hierarchies, JSON arrays and tough interview SQL patterns confidently'
    ],
    projectTitle: 'Advanced SQL Interview & Query Tuning Portfolio',
    projectDesc: 'Solve 20 real-world analytical & ETL problems (consecutive login streaks, YoY rolling metrics, sessionization, SCD Type 2 history, deduplication MERGE) plus capture before/after execution-plan speedups on a large dataset.',
    projectSteps: [['WINDOWS', 'Rank & Frames', 'Rolling & Lag/Lead'], ['ETL SQL', 'MERGE & SCD2', 'Idempotent updates'], ['PATTERNS', 'Recursive/Gaps', 'Hard interviews'], ['TUNE', 'Plans & Indexes', 'Cut logical reads']],
    tools: 'Advanced SQL · Window Functions · Frame Clauses · Recursive CTEs · MERGE · SCD Type 2 · Execution Plans · Indexes · SARGability',
    metaDescHyd: 'Advanced SQL training in Hyderabad: window functions, LAG/LEAD, frame clauses, recursive CTEs, MERGE, SCD Type 2 & execution plan tuning.',
    metaDescOnline: 'Live online Advanced SQL course across India. Master window functions, gaps-and-islands, query tuning & tough Data Engineering SQL interviews.',
    answer: 'Advanced SQL training masters window functions, analytical patterns, MERGE/SCD2 ETL SQL and execution-plan tuning for interviews and production.',
    related: ['SQL', 'Data Warehousing', 'Data Modelling', 'Azure SQL Database'],
    extraFaqs: [
      ['Are window functions asked in almost every Data Engineer interview?', 'Yes — deduplication with ROW_NUMBER, top-N per group, LAG/LEAD comparisons and running totals appear constantly in live SQL screens.'],
      ['What is a gaps-and-islands SQL problem?', 'A classic pattern finding contiguous streaks (like 3 consecutive active days or login sessions) using ROW_NUMBER subtraction or LAG flags.'],
      ['Does this cover execution-plan tuning?', 'Yes — learn seeks vs scans, covering indexes, implicit conversions, non-SARGable filters and rewriting slow correlated subqueries.']
    ],
    modules: [
      m('Window functions core: OVER, PARTITION & ORDER', 'Compute row-level analytical metrics without collapsing your rows via GROUP BY.', ['ROW_NUMBER, RANK & DENSE_RANK', 'NTILE & percentiles', 'Top-N per group pattern', 'Deterministic tie-breaking'], 'Write deduplication and top-3 products per region queries.', 'You solve ranking and dedup problems effortlessly.'),
      m('Offsets, running totals & frame clauses', 'Unlock LAG/LEAD deltas and precise moving-window calculations.', ['LAG & LEAD period comparisons', 'FIRST_VALUE / LAST_VALUE traps', 'ROWS BETWEEN vs RANGE BETWEEN', '7-day moving average & YTD'], 'Build rolling 30-day revenue and month-over-month churn metrics.', 'You master subtle window framing edge cases.'),
      m('Hard interview patterns: gaps, islands & streaks', 'Crack the exact logic puzzles interviewers love for senior screening.', ['Consecutive login/purchase streaks', 'Sessionization with time gaps', 'Date-range overlap detection', 'Self-join vs window solutions'], 'Solve 5 classic streak and overlap problems cleanly from scratch.', 'You approach unfamiliar SQL puzzles systematically.'),
      m('Recursive CTEs & hierarchical data', 'Traverse org charts, bill-of-materials trees and generated date spines cleanly.', ['Anchor vs recursive member', 'Max recursion guardrails', 'Generating date/number calendars', 'Detecting missing report dates'], 'Build an org hierarchy path and fill missing dates in a sales series.', 'You can model trees and contiguous calendars purely in SQL.'),
      m('Idempotent MERGE & SCD Type 2 SQL', 'Write dependable incremental ETL loads directly in modern SQL warehouses.', ['MERGE syntax & pitfall awareness', 'Soft-delete synchronization', 'Full SCD Type 2 expiry & insert', 'Reconciliation & row-hash checks'], 'Build and double-run an SCD Type 2 customer update script.', 'You can own warehouse dimension loading in SQL.'),
      m('Pivot, grouping sets & semi-structured SQL', 'Produce flexible cross-tabs, multi-level rollups and parsed JSON columns.', ['PIVOT vs conditional aggregation', 'ROLLUP, CUBE & GROUPING SETS', 'JSON extraction patterns', 'UNPIVOT normalization'], 'Turn nested JSON order items into flat analytical rows and rollups.', 'You handle flexible reporting and nested inputs cleanly.'),
      m('Query execution plans & indexing mechanics', 'Diagnose slow queries with evidence instead of guessing.', ['Logical order of SQL execution', 'Seek vs scan & key lookup cost', 'SARGability & function-on-column traps', 'Covering indexes & cardinality'], 'Rewrite 4 slow queries and verify reduced reads via execution plans.', 'You write fast SQL by default and debug slow queries calmly.'),
      m('Capstone: timed SQL interview & tuning challenge', 'Complete a 20-problem portfolio plus one measured optimization write-up.', ['Mixed analytical & ETL problems', 'Clean CTE formatting', 'Edge-case test inputs', 'Plan comparison summary'], 'Explain solutions aloud clearly as in a live hiring round.', 'You are fully confident for tough Data Engineering SQL interviews.')
    ]
  },

  'Python for Data Engineering': {
    summary: 'Learn practical, maintainable Python built specifically for data engineering — not web dev bloat. Master data structures, file I/O (CSV/JSON/Parquet), REST API ingestion with pagination/retries, Pandas essentials, SQL database connections, logging, exception handling, testing and CLI pipeline scripts.',
    who: 'SQL/ETL developers adding Python, freshers preparing for DE roles, and aspiring PySpark/Airflow/Databricks engineers.',
    prereqs: 'None required — starts from crisp Python fundamentals before moving straight into real data engineering scripts.',
    outcomes: [
      'Write clean, modular Python scripts using functions, comprehensions, dataclasses and virtual environments',
      'Ingest CSV, JSON, Parquet and paginated REST APIs reliably with retries, timeouts and validation',
      'Connect Python pipelines safely to SQL databases using parameterized queries and env vars',
      'Add structured logging, error handling and pytest unit checks to make scripts production-ready'
    ],
    projectTitle: 'API-to-Parquet Automated Python Data Extractor',
    projectDesc: 'Build a reusable Python package pulling paginated REST API data with retry/backoff, validating required schema fields, writing clean Parquet files, logging metrics, reading secrets from environment variables and passing pytest checks.',
    projectSteps: [['EXTRACT', 'REST API', 'Paginate & retry'], ['VALIDATE', 'Schema Check', 'Log bad payloads'], ['STORE', 'Parquet / SQL', 'Parameterized I/O'], ['TEST', 'pytest & Env', 'No hardcoded keys']],
    tools: 'Python · requests · json/csv · Parquet · Pandas Basics · SQLAlchemy/ODBC · logging · python-dotenv · pytest · venv',
    metaDescHyd: 'Python for Data Engineering training in Hyderabad: files, Parquet, REST APIs, retries, SQL integration, logging, testing & pipeline scripts.',
    metaDescOnline: 'Live online Python for Data Engineering course across India. Build modular API extractors, Parquet loaders, validation & tested automation scripts.',
    answer: 'Python for Data Engineering focuses on writing clean, modular, tested code to extract, validate, automate and move data reliably.',
    related: ['PySpark', 'SQL', 'Data Pipelines', 'Git and GitHub'],
    extraFaqs: [
      ['How is Python for Data Engineering different from general Python?', 'We skip GUI/game/Django filler and focus directly on files, APIs, JSON flattening, SQL connectors, logging, retries, validation, testing and modularity used in pipelines.'],
      ['Do I need OOP and DSA for Data Engineering interviews?', 'Focus first on strong data structures (dicts, sets, lists), string/date parsing, time complexity awareness, clean functions and file/API handling — these dominate DE coding rounds.'],
      ['Does this prepare me for PySpark?', 'Yes — comfortable Python functions, lambdas, dicts and debugging habits make PySpark DataFrame coding dramatically easier.']
    ],
    modules: [
      m('Python essentials & dev environment hygiene', 'Set up reproducible virtual environments and learn core syntax cleanly.', ['venv, pip & requirements.txt', 'Lists, dicts, sets & tuples', 'Comprehensions & sorting', 'Functions, type hints & modules'], 'Write a clean data-grouping script using dicts/sets and zero hacks.', 'You write readable Python with proper dependency isolation.'),
      m('Working with CSV, JSON, Parquet & paths', 'Read, flatten and write the exact file formats data teams touch daily.', ['pathlib & OS-safe file handling', 'csv.DictReader & large-file streaming', 'Nested JSON flattening', 'Reading/writing Parquet efficiently'], 'Convert nested API JSON extracts into flat typed Parquet files.', 'You process local and batch files cleanly without memory spikes.'),
      m('REST API ingestion, pagination & retries', 'Extract external APIs resiliently instead of crashing on the first timeout.', ['HTTP status codes & requests', 'Offset/cursor pagination loops', 'Timeouts & exponential backoff', 'Rate-limit etiquette'], 'Build a paginated API extractor recovering gracefully from simulated 429s.', 'You can engineer reliable automated API ingestion scripts.'),
      m('Configuration, secrets & environment variables', 'Never commit API keys, passwords or hardcoded machine paths to Git.', ['os.environ & .env files', 'YAML/JSON pipeline configs', '.gitignore hygiene', 'CLI flags with argparse'], 'Externalize all paths and credentials from an extractor script.', 'Your scripts run safely across laptops, servers and CI.'),
      m('Connecting Python to SQL databases', 'Load and extract relational data safely without SQL injection risks.', ['Parameterized queries (never f-strings)', 'Bulk insert batching', 'Connection context managers', 'Watermark-based Python extracts'], 'Pull incremental rows from SQL and write a reconciled local Parquet file.', 'You integrate Python smoothly with relational databases.'),
      m('Pandas essentials (and knowing its limits)', 'Use Pandas smartly for light exploration and profiling — not giant jobs.', ['Series/DataFrame cleaning', 'Merges, groupby & profiling', 'Chunked reads for medium files', 'When to switch to PySpark'], 'Profile dirty CSV columns and flag missing/outlier distributions.', 'You use Pandas productively without hitting OOM traps.'),
      m('Logging, exception handling & unit testing', 'Turn one-off scripts into maintainable, debuggable pipeline code.', ['Structured logging vs print()', 'Specific try/except & error context', 'Writing pure testable functions', 'pytest assertions & fixtures'], 'Add logging and 5 pytest checks verifying cleaning and edge cases.', 'You ship reliable Python that teammates can trust.'),
      m('Capstone: tested API-to-Parquet extractor', 'Deliver a complete CLI-runnable data pipeline package with tests and README.', ['Modular package layout', 'Retries + schema validation', 'Parquet output + audit log', 'Passing pytest suite'], 'Walk through error handling, secrets hygiene and scaling notes.', 'You have a clean Python Data Engineering repo for interviews.')
    ]
  },

  'Data Warehousing': {
    summary: 'Master timeless enterprise Data Warehousing concepts powering Snowflake, Synapse, BigQuery, Redshift and Microsoft Fabric. Learn OLTP vs OLAP, Kimball dimensional modeling, grain, facts & dimensions, SCD Type 1/2/3, conformed bus matrices, staging layers, ETL loads and analytical serving.',
    who: 'SQL/BI developers, aspiring Analytics & Data Engineers and professionals building enterprise warehouses in Azure, Synapse or Fabric.',
    prereqs: 'Basic SQL querying and understanding of relational tables and business reporting.',
    outcomes: [
      'Separate OLTP operational databases cleanly from OLAP analytical warehouse models',
      'Design rock-solid Kimball star schemas with explicit grain and surrogate keys',
      'Implement SCD Type 0/1/2/3, factless facts, snapshots and late-arriving dimensions cleanly',
      'Connect modern cloud warehousing (Fabric/Synapse/Lakehouse) with governance and auditability'
    ],
    projectTitle: 'Kimball Enterprise Data Warehouse Design & Bus Matrix',
    projectDesc: 'Design a multi-process retail warehouse covering Orders, Inventory Snapshots and Promotions: define the enterprise bus matrix, star schemas, exact grain statements, SCD Type 2 customer tracking and SQL reconciliation queries.',
    projectSteps: [['BUS', 'Process Matrix', 'Conformed dims'], ['MODEL', 'Star Schemas', 'Grain & keys'], ['HISTORY', 'SCD Type 2', 'Effective dates'], ['SERVE', 'OLAP Views', 'Fast BI KPIs']],
    tools: 'Data Warehousing · Kimball · Star & Snowflake Schema · SCD Type 1/2/3 · Surrogate Keys · Bus Matrix · Fact Tables · SQL / Fabric Warehouse',
    metaDescHyd: 'Data Warehousing training in Hyderabad: OLTP vs OLAP, Kimball star schemas, grain, SCD Type 2, bus matrix, fact design & cloud warehouse labs.',
    metaDescOnline: 'Live online Data Warehousing course across India. Master dimensional modeling, facts, dimensions, SCDs & modern cloud warehousing patterns.',
    answer: 'Data Warehousing training builds durable Kimball dimensional modeling, history tracking and analytical design skills for every cloud warehouse.',
    related: ['Data Modelling', 'Fabric Data Warehouse', 'Azure Synapse Analytics', 'SQL'],
    extraFaqs: [
      ['Is Kimball dimensional modeling still relevant with modern cloud lakes?', 'Absolutely — even inside Databricks, Snowflake and Microsoft Fabric, Gold layers still rely on clear grain, star schemas, conformed dimensions and SCD history so BI metrics stay consistent and fast.'],
      ['Star schema vs Snowflake schema — which should I prefer?', 'Prefer Star schemas in analytical serving layers for simpler SQL joins and faster BI engine performance; normalize only when strict maintenance or massive dimension redundancy justifies it.'],
      ['What does “grain” mean in a fact table?', 'Grain defines exactly what one single row represents (e.g., “one line item per customer order”). Locking grain early prevents accidental double counting.']
    ],
    modules: [
      m('OLTP vs OLAP & warehouse architecture', 'Understand why analytical platforms store and model data differently from apps.', ['Transactional vs analytical patterns', 'Staging, EDW & Data Mart layers', 'Kimball vs Inmon philosophies', 'Modern cloud warehouse evolution'], 'Classify 6 schemas/queries as OLTP or OLAP with clear rationale.', 'You understand why dedicated analytical models exist.'),
      m('Business process & enterprise bus matrix', 'Gather real reporting needs before drawing a single table box.', ['Identifying business processes', 'Defining conformed dimensions', 'Building a bus matrix', 'Avoiding departmental silos'], 'Build a 3-process bus matrix sharing Customer, Date and Product.', 'You plan multi-subject warehouses coherently.'),
      m('Fact table design & locking the grain', 'Choose measures and granularity carefully to stop double-counting bugs.', ['Transaction, snapshot & accumulating facts', 'Factless fact tables', 'Additive, semi-additive & non-additive', 'Avoiding mixed-grain errors'], 'Design grain statements and fact columns for sales & inventory.', 'You build fact tables that answer business questions accurately.'),
      m('Dimension tables & surrogate keys', 'Decouple analytics cleanly from changing operational system IDs.', ['Natural vs surrogate keys', 'Role-playing dimensions (Order/Ship Date)', 'Junk & degenerate dimensions', 'Handling unknown/missing keys (-1)'], 'Design a rich Date dimension and clean Customer/Product dims.', 'You build intuitive, BI-friendly dimension tables.'),
      m('Slowly Changing Dimensions (SCD Types 0–3)', 'Track customer, product and territory changes accurately over time.', ['Type 0/1 overwrite vs Type 2 history', 'Effective start/end dates & current flag', 'Type 3 & mini-dimensions', 'Late-arriving dimension handling'], 'Implement full SCD Type 2 logic handling updates and re-reads.', 'You preserve accurate historical reporting effortlessly.'),
      m('Loading order, reconciliation & data quality', 'Populate dimensions and facts safely without broken foreign-key lookups.', ['Load dims before facts sequence', 'Inferred member placeholders', 'Source-to-mart reconciliation', 'Audit & batch-ID columns'], 'Create a load sequence checklist and revenue reconciliation query.', 'You operate reliable warehouse refresh cycles.'),
      m('Cloud warehousing: Fabric, Synapse & Lakehouse', 'Apply classic Kimball discipline inside open Delta cloud platforms.', ['OneLake & Delta-backed warehouses', 'Columnstore & Direct Lake benefits', 'Materialized views vs aggregations', 'Cost & query performance hygiene'], 'Map a star schema cleanly to Fabric Data Warehouse or Gold Delta.', 'You unite timeless modeling with modern cloud tech.'),
      m('Capstone: complete Kimball DW blueprint', 'Deliver bus matrix, ER/star diagrams, DDL, SCD2 SQL and audit queries.', ['Grain & KPI contract', 'Star schema DDL scripts', 'SCD Type 2 walkthrough', 'BI readiness checklist'], 'Defend grain, key and SCD choices as in an architecture review.', 'You design warehouses that analytics teams genuinely love.')
    ]
  },

  'Data Modelling': {
    summary: 'Design clean, unambiguous data models from operational ERDs to analytical star schemas. Master conceptual/logical/physical design, normalization (1NF–3NF), entities, relationships, cardinality, keys, dimensional modeling, Data Vault overview and preventing double-counting or orphaned records.',
    who: 'Data engineers, SQL developers, BI/analytics engineers, database designers and backend devs handling complex data schemas.',
    prereqs: 'Basic familiarity with tables, spreadsheets or simple SQL queries.',
    outcomes: [
      'Translate ambiguous business requirements into clean conceptual, logical and physical models',
      'Normalize operational schemas cleanly to 3NF and intentionally denormalize for analytics',
      'Spot cardinality traps (many-to-many fan-outs, ambiguous paths, mixed grain) before coding',
      'Document entity definitions, naming standards and data contracts clearly for cross-functional teams'
    ],
    projectTitle: 'Operational-to-Analytical Data Model Suite',
    projectDesc: 'Model one business domain end to end: build a normalized 3NF operational ERD, map entity-relationship rules and edge cases, then transform it into a documented dimensional star schema with validated SQL test cases.',
    projectSteps: [['DEFINE', 'Entities & Rules', 'Business glossary'], ['NORMALIZE', '3NF ERD', 'OLTP integrity'], ['MODEL', 'Star Schema', 'OLAP serving'], ['VERIFY', 'Edge Cases', 'No fan-out bugs']],
    tools: 'Data Modelling · ERD · 1NF–3NF Normalization · Cardinality · Star/Snowflake Schema · Data Vault Intro · Naming Conventions · SQL DDL',
    metaDescHyd: 'Data Modelling training in Hyderabad: ERDs, 1NF–3NF normalization, cardinality, star schemas, SCDs, Data Vault intro & SQL modeling labs.',
    metaDescOnline: 'Live online Data Modelling course across India. Turn messy requirements into clean relational 3NF and analytical star-schema models.',
    answer: 'Data Modelling training teaches how to structure entities, relationships, keys and grain cleanly for both operational apps and analytics platforms.',
    related: ['Data Warehousing', 'SQL', 'Advanced SQL', 'Medallion Architecture'],
    extraFaqs: [
      ['Why is data modelling important for Data Engineers?', 'Bad models force ugly SQL workarounds, broken BI numbers, slow joins and duplicate logic across every pipeline. Clean models prevent bugs at the root.'],
      ['When should I use 3NF vs Star Schema?', 'Use 3NF for transactional operational databases where fast, anomaly-free writes matter. Use Star Schema in analytical Gold/Warehouse layers where simple, fast reads matter.'],
      ['Does this cover Data Vault concepts?', 'Yes — an overview module explains Hubs, Links and Satellites so you recognize when enterprise teams adopt Data Vault in Silver/EDW layers.']
    ],
    modules: [
      m('Conceptual, logical & physical modeling', 'Move methodically from stakeholder language to exact database DDL.', ['Three levels of modeling', 'Business glossary & definitions', 'Naming & typing standards', 'Modeling as communication'], 'Draft a conceptual model from a one-page business brief.', 'You turn vague requests into clear structural designs.'),
      m('Entities, attributes, keys & relationships', 'Capture real-world objects and business rules precisely.', ['Natural, composite & surrogate keys', '1:1, 1:N & M:N relationships', 'Bridge/associative entities', 'Optionality & NULL semantics'], 'Resolve two many-to-many relationships cleanly with bridge tables.', 'You eliminate ambiguous table joins before coding.'),
      m('Normalization (1NF, 2NF, 3NF) in practice', 'Eliminate update, insert and delete anomalies in operational schemas.', ['Repeating groups & atomicity (1NF)', 'Partial dependencies (2NF)', 'Transitive dependencies (3NF)', 'When controlled denormalization helps'], 'Normalize a chaotic flat order spreadsheet into crisp 3NF tables.', 'You design anomaly-free transactional databases.'),
      m('Dimensional modeling for analytics', 'Reshape normalized records into fast, self-explanatory star schemas.', ['Facts, dimensions & grain', 'Conformed dimensions', 'Snowflake vs Star tradeoffs', 'Degenerate & junk dimensions'], 'Convert your 3NF retail ERD into a clean analytical star schema.', 'You build models analysts query correctly on the first try.'),
      m('Handling time, history & schema evolution', 'Design models that survive changing prices, addresses and new attributes.', ['Effective-dated history tables', 'Snapshot vs transactional grain', 'SCD Type 1/2 modeling patterns', 'Forward-compatible column design'], 'Model historical product prices so past invoices never change.', 'You protect historical truth against silent overwrites.'),
      m('Data Vault & One Big Table (OBT) overview', 'Recognize modern alternatives used in large cloud lakehouses.', ['Data Vault Hubs, Links & Satellites', 'When OBT speeds columnar engines', 'Hybrid Silver Vault + Gold Star', 'Choosing complexity wisely'], 'Compare 3NF, Data Vault, Star and OBT for 4 team profiles.', 'You pick modeling styles pragmatically, not dogmatically.'),
      m('Preventing cardinality & fan-out traps', 'Audit real models for double-counting, cycles and ambiguous join paths.', ['Fan-trap & chasm-trap diagnosis', 'Mixed-grain fact bugs', 'Composite join integrity', 'SQL uniqueness test scripts'], 'Inspect a buggy model and fix 3 hidden double-counting flaws.', 'You catch expensive reporting bugs during design review.'),
      m('Capstone: full domain model documentation', 'Deliver ERD, Star Schema, glossary, DDL and edge-case test matrix.', ['3NF operational diagram', 'Gold Star Schema diagram', 'Key & SCD documentation', 'SQL validation checks'], 'Present design decisions and defend tradeoffs clearly.', 'You build modeling credibility for DE and Architect roles.')
    ]
  },

  'Data Pipelines': {
    summary: 'Design reliable, end-to-end data pipelines across ingestion, transformation, orchestration, quality, security, monitoring and recovery. Learn DAG architecture, watermarks, retries, idempotency, alerting, SLAs and how core pipeline patterns translate identically across Airflow, ADF and Microsoft Fabric.',
    who: 'Aspiring Data Engineers, Python/SQL developers and ops/support engineers wanting tool-agnostic mastery of production data pipelines.',
    prereqs: 'Basic familiarity with SQL or Python and working with files/tables.',
    outcomes: [
      'Architect clean end-to-end batch and event-driven pipeline DAGs with explicit contracts',
      'Implement incremental loading, retries, backfills and idempotent writes safely',
      'Add automated data quality checks, SLA monitoring, structured logs and actionable alerts',
      'Translate core pipeline patterns seamlessly across ADF, Fabric Data Pipelines and Airflow'
    ],
    projectTitle: 'Production-Shaped End-to-End Data Pipeline Blueprint & Build',
    projectDesc: 'Build a modular source-to-curated pipeline featuring config-driven extraction, incremental watermarks, validation gates, quarantine routing, idempotent target writes, failure alerts and a concise operational runbook.',
    projectSteps: [['CONTRACT', 'Source & SLA', 'Schema & freshness'], ['MOVE', 'Incremental', 'Watermark & retry'], ['CHECK', 'Quality Gate', 'Quarantine errors'], ['OPERATE', 'Monitor', 'Alerts & runbook']],
    tools: 'Data Pipelines · DAGs · Watermarks · Idempotency · Data Quality · Observability · Alerts · Backfills · ADF / Fabric / Airflow Mapping',
    metaDescHyd: 'Data Pipelines training in Hyderabad: DAG design, incremental loads, idempotency, quality gates, monitoring, alerting & ADF/Fabric/Airflow patterns.',
    metaDescOnline: 'Live online Data Pipelines course across India. Build reliable, self-healing, monitored data workflows transferable to any cloud platform.',
    answer: 'Data Pipelines training teaches the engineering patterns that make ingestion, transformation, orchestration and operations dependable on any stack.',
    related: ['ETL and ELT', 'Azure Data Factory', 'Fabric Data Pipelines', 'Python for Data Engineering'],
    extraFaqs: [
      ['Will these skills work outside Microsoft tools (like Airflow/dbt)?', 'Yes — DAG dependencies, idempotency, watermarks, backfills, quality gates and runbooks apply identically across Airflow, ADF, Fabric, Prefect and dbt.'],
      ['What makes a pipeline “production-ready”?', 'Clear contracts, least-privilege secrets, incremental safe reruns, automated data quality checks, actionable failure alerts and a short replay runbook.'],
      ['Does this cover batch and streaming?', 'It focuses deeply on reliable batch/micro-batch orchestration while introducing event-driven triggers and streaming tradeoffs.']
    ],
    modules: [
      m('Pipeline anatomy & data contracts', 'Frame source, consumer, freshness SLA, volume and failure impact up front.', ['Batch vs event-driven triggers', 'Data contract essentials', 'SLAs, SLOs & ownership', 'Mapping pipelines to tools'], 'Write a clear 1-page pipeline brief before selecting any tool.', 'You engineer around requirements instead of tool hype.'),
      m('DAG design & task modularity', 'Break monolith scripts into focused, retryable, independently testable steps.', ['Idempotent task boundaries', 'Extract/validate/transform/publish DAG', 'Fan-out & fan-in patterns', 'Dynamic parameterization'], 'Split a giant script into a clean 5-task modular DAG.', 'Your pipelines become simple to debug and extend.'),
      m('State, watermarks & incremental sync', 'Track exactly what has already processed so reruns never drift.', ['Control/state store design', 'High-watermark advancement rules', 'Handling late-arriving windows', 'Soft vs hard delete sync'], 'Test two consecutive runs and a late record scenario cleanly.', 'You deliver accurate incremental data movement.'),
      m('Idempotency, atomicity & backfills', 'Ensure partial failures never leave half-written corrupt tables behind.', ['Write-Audit-Publish (WAP) pattern', 'Atomic partition swaps / MERGE', 'Replaying missed date ranges', 'Preventing double-write bugs'], 'Simulate a mid-run crash and prove clean automated recovery.', 'You eliminate painful manual cleanup after outages.'),
      m('Data quality gates & quarantine routing', 'Catch silent bad numbers before downstream teams notice them.', ['Schema, null & range assertions', 'Volume anomaly checks', 'Referential & uniqueness checks', 'Dead-letter quarantine tables'], 'Inject corrupted sample rows and verify quality gate alerts.', 'You protect analytical trust automatically.'),
      m('Secrets, configs & multi-environment promotion', 'Separate code from environment configuration cleanly across Dev/Test/Prod.', ['Environment configs & secrets', 'Parameterizing paths & endpoints', 'Git versioning & PR checks', 'Dry-run testing practices'], 'Promote one parameterized pipeline config from Dev to Prod.', 'You stop breaking production with manual edits.'),
      m('Observability, alerting & incident runbooks', 'Know about broken feeds before stakeholders send Slack messages.', ['Structured run logs & metrics', 'Avoiding alert fatigue', 'Root-cause triage checklist', 'Writing 1-page replay runbooks'], 'Write a crisp operator runbook for your top 3 failure scenarios.', 'You make on-call pipeline support calm and repeatable.'),
      m('Capstone: cross-platform pipeline handover', 'Deliver a documented, tested pipeline with ADF, Fabric & Airflow mapping.', ['Runnable modular pipeline', 'Quality & replay proof', 'SLA & alert summary', 'Handover presentation'], 'Walk through happy path, failure recovery and scaling changes.', 'You can build and defend reliable data pipelines anywhere.')
    ]
  },

  'Git and GitHub': {
    summary: 'Master Git version control and GitHub collaboration workflows tailored for data engineers. Learn commits, branching strategies, pull requests, resolving merge conflicts, .gitignore hygiene (never leaking secrets or CSVs!), tagging, releases and Git integration with ADF, Databricks and Microsoft Fabric.',
    who: 'Data engineers, SQL/Python developers, BI analysts and beginners moving from emailed scripts and `_final_v2.sql` files to real engineering workflows.',
    prereqs: 'Basic computer skills and comfort editing SQL/Python/text files.',
    outcomes: [
      'Track SQL, Python, notebook and pipeline code cleanly using commits, branches and Git history',
      'Collaborate safely using GitHub pull requests, code reviews and conflict resolution',
      'Protect repositories from leaked passwords, .env files, large datasets and stray binaries',
      'Connect Git repositories cleanly to Azure Data Factory, Databricks Repos and Microsoft Fabric'
    ],
    projectTitle: 'Team-Ready Data Engineering GitHub Repository',
    projectDesc: 'Set up a clean portfolio/team repo with proper .gitignore, feature branches, PR review workflow, deliberate merge conflict resolution, semantic release tag, clean README and secret-scanning checks.',
    projectSteps: [['INIT', 'Clean Repo', '.gitignore & structure'], ['BRANCH', 'Feature Flow', 'Small atomic commits'], ['REVIEW', 'Pull Request', 'Resolve conflicts'], ['SYNC', 'Cloud Tools', 'ADF / Fabric / DBX']],
    tools: 'Git · GitHub · Branching · Pull Requests · Merge Conflicts · Rebase Basics · .gitignore · Releases · ADF/Databricks/Fabric Git Integration',
    metaDescHyd: 'Git and GitHub training in Hyderabad for data engineers: branching, PR reviews, merge conflicts, secret hygiene & ADF/Databricks/Fabric Git sync.',
    metaDescOnline: 'Live online Git & GitHub course across India tailored for data engineers. Stop losing SQL/Python changes and master clean team collaboration.',
    answer: 'Git and GitHub training teaches version control, pull requests, conflict resolution, secret safety and cloud platform Git integration for data teams.',
    related: ['CI/CD', 'Linux Fundamentals', 'Python for Data Engineering', 'Azure Data Factory'],
    extraFaqs: [
      ['Why do data engineers need Git if ADF and Fabric have GUIs?', 'Both ADF and Microsoft Fabric store pipelines, notebooks and workspace items as Git-tracked code for backup, pull-request reviews, rollback and automated Dev→Prod promotion.'],
      ['Should I commit CSV/Parquet datasets or .env files to GitHub?', 'Never commit secrets (.env, keys, tokens) or large raw datasets to Git — use .gitignore, sample tiny fixtures and cloud storage instead.'],
      ['Do I need command-line Git or GitHub Desktop?', 'We teach core CLI commands you’ll use everywhere (including servers and CI) so any GUI tool becomes effortless afterward.']
    ],
    modules: [
      m('Why version control matters for data teams', 'Replace copy-pasted backups with clean, searchable, reversible history.', ['Local vs remote repo mental model', 'Working tree, staging & commit', 'git init, status, add & commit', 'Writing clear commit messages'], 'Track a small SQL/Python project across 5 meaningful commits.', 'You never lose working pipeline logic again.'),
      m('Git hygiene: .gitignore & secret safety', 'Stop leaking passwords, .env files and multi-GB CSV dumps publicly.', ['Crafting data-engineering .gitignore', 'Removing accidentally staged files', 'Sample fixtures vs real data', 'What to do if a secret leaks'], 'Audit and clean a repo missing .gitignore rules before first push.', 'You protect credentials and keep repos lean and fast.'),
      m('Branching strategies for data engineering', 'Isolate experiments and bug fixes cleanly away from stable main.', ['Feature branches & hotfixes', 'Trunk-based vs GitFlow basics', 'Switching & inspecting branches', 'Safe stashing during interruptions'], 'Develop two independent SQL features cleanly on separate branches.', 'You work concurrently without breaking teammates.'),
      m('GitHub remotes, Pull Requests & code reviews', 'Collaborate professionally using peer reviews instead of blind pushes.', ['clone, fetch, pull & push', 'Opening clear Pull Requests', 'Constructive data-code reviews', 'Protecting the main branch'], 'Open, review, refine and squash-merge a clean Pull Request.', 'You follow real enterprise engineering workflows.'),
      m('Merge conflicts & safe history recovery', 'Fix conflicts calmly and undo mistakes without losing work.', ['Understanding conflict markers', 'Resolving SQL/Python conflicts', 'git revert vs git reset', 'git log, diff & blame'], 'Resolve an intentional conflict and safely revert one bad commit.', 'You stop fearing Git errors and recover cleanly.'),
      m('Rebasing basics, tags & releases', 'Keep history tidy and mark exact deployed versions clearly.', ['Merge vs rebase tradeoffs', 'Annotated version tags (v1.0.0)', 'GitHub Releases & changelogs', 'When never to rewrite shared history'], 'Tag a clean milestone release with structured notes.', 'You trace production bugs straight back to exact code.'),
      m('Git integration with ADF, Databricks & Fabric', 'Apply repo workflows directly inside modern cloud data platforms.', ['ADF Git collaboration branch', 'Databricks Git Folders', 'Microsoft Fabric Git sync', 'Handling notebook JSON diffs'], 'Map branch→workspace topology for Dev, Test and Prod teams.', 'You connect modern data portals to Git confidently.'),
      m('Capstone: showcase-ready GitHub DE repo', 'Polish a clean, well-structured repo recruiters and engineers love inspecting.', ['Logical src/tests/docs structure', 'Comprehensive README & diagram', 'Protected main + clean history', 'Zero secrets or junk files'], 'Deliver a live walkthrough of branches, PR history and cloud sync.', 'Your GitHub profile reflects genuine engineering discipline.')
    ]
  },

  'CI/CD': {
    summary: 'Automate testing, validation and safe promotion of data engineering code across Dev, Test and Production. Learn YAML pipeline syntax, automated linting & pytest gates, secret management, environment configs, artifact builds and CI/CD workflows for Python, SQL, ADF, Databricks and Microsoft Fabric.',
    who: 'Data engineers, analytics engineers, DevOps-curious developers and teams eliminating error-prone manual production deployments.',
    prereqs: 'Basic comfort with Git/GitHub (branches, PRs) and simple SQL or Python scripts.',
    outcomes: [
      'Write clean YAML CI pipelines running automated linting, SQL/Python tests and secret scans on PRs',
      'Promote parameterized configurations safely across Dev, Test and Production environments',
      'Protect deployment credentials with OIDC/service principals and encrypted CI secrets',
      'Outline automated release flows for ADF, Databricks Asset Bundles and Microsoft Fabric'
    ],
    projectTitle: 'Automated CI/CD Pipeline for a Data Engineering Repo',
    projectDesc: 'Create a GitHub Actions workflow that triggers on Pull Requests to lint Python/SQL, run pytest data checks, scan for leaked secrets, build a clean deployment bundle and gate main-branch release promotion with environment config swapping.',
    projectSteps: [['PR CHECK', 'Lint + Test', 'Automated CI'], ['SECURITY', 'Secret Scan', 'No key leaks'], ['PACKAGE', 'Artifact', 'Env configs'], ['DEPLOY', 'Dev → Prod', 'Gated CD']],
    tools: 'CI/CD · YAML Pipelines · GitHub Actions · Azure DevOps Concepts · pytest · SQLFluff/Ruff · Environments & Secrets · ADF/Databricks/Fabric Promotion',
    metaDescHyd: 'CI/CD training in Hyderabad for data engineers: YAML pipelines, GitHub Actions, automated testing, secret scanning & Dev→Prod promotion for ADF/Fabric.',
    metaDescOnline: 'Live online CI/CD course across India tailored for data engineering. Automate testing, linting & safe Dev→Prod deployments for Python, SQL & cloud.',
    answer: 'CI/CD training teaches automated testing, secret checks and repeatable Dev-to-Prod promotion for data pipelines, SQL, Databricks and Fabric.',
    related: ['Git and GitHub', 'Linux Fundamentals', 'Python for Data Engineering', 'Azure Data Factory'],
    extraFaqs: [
      ['Why is CI/CD harder (and more important) for data than web apps?', 'Because data pipelines touch live persistent state, schemas and historical tables — automated checks and clean rollbacks prevent silent corruption across downstream reports.'],
      ['Does this cover both GitHub Actions and Azure DevOps ideas?', 'Yes — YAML stages, jobs, steps, runners, environments and secret injection transfer identically between GitHub Actions and Azure DevOps Pipelines.'],
      ['Can Microsoft Fabric and ADF use CI/CD?', 'Yes — ADF uses Git + ARM template releases, Databricks uses Asset Bundles, and Fabric supports Git integration plus deployment pipelines.']
    ],
    modules: [
      m('Why data teams need CI/CD discipline', 'Eliminate “works on my laptop” and risky manual portal edits.', ['Manual deploys vs automated gates', 'CI (verify) vs CD (promote)', 'Stateful data deployment challenges', 'Roll-forward vs rollback thinking'], 'List 5 manual deployment risks in a typical ETL team and automate fixes.', 'You see CI/CD as practical risk reduction, not overhead.'),
      m('YAML workflow anatomy & runners', 'Read and author clean pipeline definitions without copy-paste confusion.', ['Triggers (push, PR, manual, schedule)', 'Workflows, jobs, steps & runners', 'Caching dependencies cleanly', 'Conditionals & matrix builds'], 'Write a working YAML workflow echoing context and running Python tests.', 'You read and edit CI/CD YAML files fluently.'),
      m('Automated CI quality gates (lint + test)', 'Catch syntax errors, broken cleaning logic and formatting drift on every PR.', ['Python linting (Ruff/Flake8)', 'Running pytest data-logic tests', 'SQL linting concepts (SQLFluff)', 'Failing fast on PR checks'], 'Configure a PR workflow blocking merges when tests fail.', 'You enforce quality automatically before code hits main.'),
      m('Secret scanning & secure authentication', 'Keep cloud credentials safe inside automated deployment runners.', ['Encrypted CI secrets & environments', 'OIDC / federated auth concepts', 'Secret scanning guardrails', 'Avoiding echo/log leaks'], 'Add a secret check step and pass config safely via env vars.', 'You prevent accidental credential exposure in automation.'),
      m('Environment separation & parameterized deploys', 'Promote the exact same tested artifact cleanly across Dev, Test and Prod.', ['Separating code vs env config', 'Approval gates & environments', 'Smoke tests post-deployment', 'Tagging deployed artifacts'], 'Parameterize target paths/tables so zero source edits occur at deploy.', 'You make deployments repeatable and auditable.'),
      m('CI/CD for ADF & Azure Databricks', 'Apply automation directly to major Azure Data Engineering tools.', ['ADF ARM template publish flow', 'Parameter overriding in releases', 'Databricks Asset Bundles overview', 'Automated Job deployment'], 'Trace end-to-end PR → build → Prod promotion for an ADF/DBX repo.', 'You can explain real Azure DE release pipelines in interviews.'),
      m('CI/CD for Microsoft Fabric & SQL projects', 'Promote Fabric workspaces, Lakehouse code and Warehouse schemas cleanly.', ['Fabric deployment pipelines', 'Variable libraries & rules', 'Git sync promotion patterns', 'Database migration script safety'], 'Design a Dev→Test→Prod promotion checklist for a Fabric workspace.', 'You ship Fabric changes cleanly with team accountability.'),
      m('Capstone: full automated DE CI/CD workflow', 'Deliver a green GitHub Actions pipeline with lint, pytest, packaging & docs.', ['Working PR CI checks', 'Artifact & env config design', 'Secret hygiene proof', 'Rollback & smoke-test plan'], 'Show a failing PR caught by CI followed by a clean green release.', 'You bring production release engineering skills to any data team.')
    ]
  },

  'Linux Fundamentals': {
    summary: 'Build essential Linux command-line fluency for data engineers. Master filesystem navigation, text/log processing (grep, awk, sed, cut, head/tail), file permissions, processes, SSH, cron scheduling, environment variables, pipes/redirection and writing practical bash scripts to automate data tasks.',
    who: 'Windows-first analysts, SQL/BI developers, freshers and Data Engineers working with cloud VMs, Docker, Spark clusters, Airflow or CI runners.',
    prereqs: 'None — starts cleanly from opening a terminal.',
    outcomes: [
      'Navigate Linux filesystems, inspect giant data/log files fast and chain pipes confidently',
      'Manage file permissions, processes, disk space, memory and environment variables accurately',
      'Automate recurring extraction/cleanup tasks safely using bash scripts and cron concepts',
      'Troubleshoot cloud VMs, SSH connections, Spark nodes and CI/CD build logs without panic'
    ],
    projectTitle: 'Bash Data Log Audit & Automated Cleanup Script',
    projectDesc: 'Write a safe, defensive bash script that checks incoming daily CSV drop folders, counts rows, greps malformed error records into a summary report, archives processed files, logs execution timestamps and guards against missing directories.',
    projectSteps: [['NAVIGATE', 'Shell & Files', 'Paths & globs'], ['INSPECT', 'Pipes & Text', 'grep / awk / cut'], ['SECURE', 'Permissions', 'chmod / env vars'], ['AUTOMATE', 'Bash Script', 'Logs & cron']],
    tools: 'Linux CLI · Bash Scripting · grep / awk / sed · Pipes & Redirection · Permissions (chmod/chown) · SSH · cron · Environment Variables · curl',
    metaDescHyd: 'Linux Fundamentals training in Hyderabad for data engineers: CLI navigation, grep/awk/sed, pipes, permissions, SSH, cron & bash automation labs.',
    metaDescOnline: 'Live online Linux Fundamentals course across India tailored for data engineers. Master terminal fluency, log parsing & shell scripting fast.',
    answer: 'Linux Fundamentals equips data engineers to inspect huge logs, troubleshoot cloud servers and automate everyday pipeline tasks from the terminal.',
    related: ['Git and GitHub', 'CI/CD', 'Python for Data Engineering', 'Data Pipelines'],
    extraFaqs: [
      ['Why do data engineers need Linux if they work in cloud GUIs?', 'Spark clusters, Airflow workers, Docker containers, CI/CD runners and most production VMs run Linux — knowing the CLI makes debugging logs and automating tasks dramatically faster.'],
      ['Do I need to install Linux on my laptop?', 'No — Windows Subsystem for Linux (WSL), Git Bash, cloud shells or lightweight containers work seamlessly for practice.'],
      ['How deep into shell scripting does this go?', 'Practical everyday DE level: safe variables, exit codes, loops, argument checks, logging and knowing when to graduate from Bash to Python.']
    ],
    modules: [
      m('Shell basics & navigating Linux filesystems', 'Move confidently through directories, hidden files, paths and wildcards.', ['Absolute vs relative paths', 'ls, cd, pwd, mkdir, cp, mv, rm', 'Hidden files (.env, .gitignore)', 'Wildcards & safe delete habits'], 'Organize a simulated raw/archive/logs directory tree cleanly via CLI.', 'You feel completely comfortable inside a Linux terminal.'),
      m('Inspecting huge data & log files safely', 'Check headers, row counts and bad lines in multi-GB files without opening Excel.', ['head, tail, less & wc -l', 'cut, sort, uniq & paste', 'gzip / tar compression checks', 'diff comparing extracts'], 'Inspect a large CSV extract, count rows and spot top duplicate IDs.', 'You diagnose data files in seconds straight from the shell.'),
      m('Pipes, redirection & text processing power', 'Combine small Unix tools into fast one-line data diagnostics.', ['stdin, stdout, stderr & > / >>', 'Chaining commands with pipes |', 'grep regex log filtering', 'awk & sed column/text fixes'], 'Extract all ERROR timestamps and failing table names from app logs.', 'You triage noisy pipeline logs effortlessly.'),
      m('Users, permissions & environment variables', 'Fix “Permission denied” errors properly instead of blindly running chmod 777.', ['Read/write/execute (rwx) bits', 'chmod, chown & least privilege', 'PATH, export & ~/.bashrc', 'Keeping secrets out of shell history'], 'Lock down a config file to owner-only and expose a runtime variable.', 'You handle Linux permissions and configs securely.'),
      m('Processes, disk, memory & troubleshooting', 'Spot full disks, runaway Python jobs and stuck ports on cloud machines.', ['ps, top/htop & kill signals', 'df -h & du -sh disk checks', 'free -h memory checks', 'Checking running background jobs'], 'Locate the largest log folders consuming space and clean up safely.', 'You diagnose resource exhaustion calmly on real VMs.'),
      m('Networking, SSH, curl & cloud shells', 'Connect to remote servers securely and test APIs directly from bash.', ['SSH keys & remote login basics', 'scp/rsync safe file transfer', 'curl testing REST API endpoints', 'Ports, DNS & connectivity checks'], 'Probe a public JSON endpoint with curl and inspect HTTP status headers.', 'You troubleshoot connectivity and APIs fast from any server.'),
      m('Practical Bash scripting & cron scheduling', 'Automate repetitive checks cleanly with error handling and logging.', ['Shebang, variables & quoting', 'if checks, loops & exit codes', 'set -euo pipefail safety', 'cron expressions & schedule logs'], 'Write a defensive bash check validating daily drop files with timestamps.', 'You automate routine data operations reliably.'),
      m('Capstone: automated log-audit & archive script', 'Combine file checks, grep/awk summaries, archiving and error safety in one script.', ['Argument validation & dry-run flag', 'Structured log output', 'Safe error exit codes', 'README + sample cron entry'], 'Run the script on valid and missing folders and verify clean reporting.', 'You bring practical Linux fluency to every cloud DE stack.')
    ]
  }
};
