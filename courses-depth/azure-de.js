export const azureDeDepth = {
  'Azure Data Engineering': {
    useCases: [
      ['Banking & FinTech', 'Regulatory & Fraud Reporting Lakehouse', 'Consolidate core banking transactions, card events and loan ledgers into governed ADLS Gen2 and Delta tables with full lineage for daily compliance snapshots.', 'Replaces brittle overnight batch scripts with auditable, replayable pipelines.'],
      ['Retail & E-Commerce', 'Omnichannel Customer 360 Platform', 'Combine web clickstreams, store POS receipts, CRM profiles and inventory feeds in ADF and Databricks to power accurate daily demand and cohort views.', 'Eliminates siloed dashboards and reconciles order totals across regions.'],
      ['Healthcare & Pharma', 'HIPAA-Conscious Clinical Data Pipeline', 'Ingest HL7/CSV clinical extracts securely with Managed Identity, Key Vault, RBAC and medallion zoning while masking sensitive identifiers in Silver.', 'Improves data readiness while keeping strict least-privilege access boundaries.'],
      ['Manufacturing & IoT', 'Telemetry & Predictive Maintenance Feed', 'Route machine sensor streams through Event Hubs into Bronze/Silver Delta tables so reliability engineers detect anomalies and downtime trends faster.', 'Turns noisy device logs into structured, queryable time-series history.']
    ],
    comparison: {
      title: 'Azure Data Factory vs Azure Databricks vs Microsoft Fabric',
      leftName: 'Azure Data Factory',
      rightName: 'Azure Databricks / Fabric',
      rows: [
        ['Primary role', 'Low-code orchestration & cloud/hybrid data movement', 'Code-first Spark transformation (DBX) or unified SaaS analytics (Fabric)'],
        ['Best workload', 'Copy activities, metadata loops, SHIR on-prem extracts', 'Complex PySpark transforms, Delta merges, ML & SQL analytics'],
        ['Coding style', 'Visual pipelines, expressions & JSON parameterization', 'Python, PySpark, SQL, Scala notebooks & Lakehouse items'],
        ['Storage integration', 'Reads/writes ADLS Gen2, SQL, APIs and 90+ connectors', 'Native Delta Lake over ADLS Gen2 (DBX) or OneLake (Fabric)'],
        ['Typical pairing', 'Triggers Databricks Jobs or Fabric notebooks downstream', 'Relies on ADF or Fabric pipelines for upstream orchestration']
      ],
      verdict: 'Strong Azure Data Engineers use each tool where it excels: ADF for governed ingestion and orchestration, Databricks for heavy PySpark/Delta processing, and Fabric when teams want unified OneLake storage and analytics serving.'
    },
    codeSnippet: {
      title: 'Incremental watermark + idempotent Delta MERGE pattern',
      lang: 'python',
      code: `# 1. Read only rows newer than the last committed watermark
inc_df = (spark.read.format("parquet").load("abfss://bronze@lake.dfs.core.windows.net/orders/")
          .filter("updated_at > current_watermark"))

# 2. Deduplicate latest record per order_id before merging into Silver
from pyspark.sql import Window, functions as F
w = Window.partitionBy("order_id").orderBy(F.col("updated_at").desc())
clean_df = inc_df.withColumn("rn", F.row_number().over(w)).filter("rn = 1").drop("rn")

# 3. Idempotent Delta MERGE ensures safe reruns with zero duplicates
clean_df.createOrReplaceTempView("stg_orders")
spark.sql("""
  MERGE INTO silver.orders AS tgt
  USING stg_orders AS src ON tgt.order_id = src.order_id
  WHEN MATCHED AND src.updated_at >= tgt.updated_at THEN UPDATE SET *
  WHEN NOT MATCHED THEN INSERT *
""")`,
      note: 'Always pair watermark ingestion with a deduplication window and MERGE statement so replaying a failed date never creates duplicate records.'
    },
    schema: [['order_id', 'STRING (PK)', 'Unique order identifier used for MERGE keys'], ['customer_id', 'STRING (FK)', 'Joins orders to customer dimension'], ['order_status', 'STRING', 'Placed, shipped, delivered or cancelled'], ['amount_usd', 'DECIMAL(12,2)', 'Order value validated >= 0 in Silver'], ['updated_at', 'TIMESTAMP', 'Watermark column for incremental loading']],
    extraProjects: [
      { title: 'Real-Time IoT Sensor Streaming Pipeline on Azure', level: 'Intermediate', stack: 'Event Hubs · Databricks · Delta Lake · Power BI', flow: 'Device events → Event Hubs → Structured Streaming → Bronze/Silver Delta → Anomaly alerts', challenge: 'Handling late-arriving timestamps, checkpoint recovery and schema drift.', outcome: 'Idempotent streaming job with watermark windowing and dead-letter quarantine.' },
      { title: 'On-Prem SQL Server to ADLS & OneLake Hybrid Migration', level: 'Production', stack: 'SHIR · ADF · ADLS Gen2 · Key Vault · OneLake Shortcuts', flow: 'On-prem SQL → Self-Hosted IR → ADF Copy → ADLS Parquet → OneLake Shortcut → SQL Endpoint', challenge: 'Zero-downtime incremental cutover without duplicating storage in Fabric.', outcome: 'Metadata-driven control table migrating multiple tables with row-count reconciliation.' }
    ],
    mistakes: [
      ['Hardcoding connection strings and keys in pipeline JSON', 'Use Managed Identity with Azure Key Vault secrets and parameterized linked services.'],
      ['Overwriting full target tables on every hourly run', 'Implement watermark-based incremental loads with partition overwrites or Delta MERGE.'],
      ['Mixing raw, cleaned and reporting files in one folder', 'Separate Bronze (immutable raw), Silver (validated Delta) and Gold (star-schema KPIs).'],
      ['Ignoring small-file proliferation from tiny micro-batches', 'Schedule periodic OPTIMIZE compaction and size partitions to 128 MB–1 GB files.'],
      ['Skipping reconciliation checks after copy activities', 'Log source vs sink row counts, null rates and schema checks inside an audit table.'],
      ['Deploying changes directly in production Studio', 'Connect Git branches, review pull requests and promote ARM/deployment artifacts cleanly.']
    ],
    interviewQas: [
      ['How do you design an idempotent Azure pipeline that survives duplicate runs?', 'Write to staging/date-partitioned paths or use Delta MERGE keyed on business IDs and updated timestamps, plus a deduplication window before updating Silver tables.'],
      ['When should you pick ADF Copy Activity vs Azure Databricks for a workload?', 'Use ADF Copy Activity for high-throughput, schema-faithful movement and orchestration. Move to Databricks when transformations need complex joins, SCD logic, Python libraries or Delta Lake maintenance.'],
      ['How do ADLS Gen2 and Microsoft Fabric OneLake relate?', 'ADLS Gen2 provides hierarchical cloud object storage inside Azure subscriptions. OneLake acts as Fabric’s unified tenant-wide lake and can reference ADLS Gen2 directly via zero-copy shortcuts.'],
      ['Why is Managed Identity preferred over SQL logins or SAS tokens?', 'Managed Identity eliminates long-lived secrets in code and rotates tokens automatically via Entra ID, making least-privilege RBAC and auditing simpler.'],
      ['What is the small-files problem and how do you fix it?', 'Too many tiny Parquet files increase listing and metadata overhead, slowing Spark and SQL reads. Fix it by coalescing writes, tuning batch sizes and running OPTIMIZE on Delta tables.'],
      ['What checks belong between Bronze, Silver and Gold layers?', 'Bronze validates readability and ingestion metadata; Silver enforces types, nullability, deduplication and PII masking; Gold reconciles aggregated KPIs and business totals against Silver.']
    ],
    roles: ['Azure Data Engineer', 'Cloud Data Engineer', 'Microsoft Fabric Data Engineer', 'ETL / Pipeline Developer', 'Databricks Data Engineer', 'Data Platform Engineer']
  },

  'Azure Data Factory': {
    useCases: [
      ['Enterprise ERP Sync', 'SAP / SQL Server Daily Incremental Extracts', 'Pull delta slices from on-premises ERP tables securely via Self-Hosted IR into ADLS Gen2 without impacting production query traffic.', 'Cuts migration runtimes from hours to minutes with automatic retries.'],
      ['SaaS Analytics', 'REST API Multi-Endpoint Ingestion', 'Loop through paginated CRM and billing endpoints using Web, Lookup and ForEach activities while storing raw JSON responses safely in Bronze.', 'Standardizes authentication, rate-limit backoff and error capture.'],
      ['Data Migration', 'Legacy SSIS to Cloud ADF Modernization', 'Replace fragile file-based SSIS packages with parameterized metadata tables and Dev→Prod ARM templates managed in Azure DevOps Git.', 'Reduces pipeline maintenance overhead by managing 50+ tables from one workflow.'],
      ['Hybrid Orchestration', 'End-to-End ADF + Databricks Scheduler', 'Coordinate raw ingestion, trigger Databricks notebook transformations on success, log audit counts in Azure SQL and send alerts on failure.', 'Gives operations teams a single pane for monitoring SLAs and replays.']
    ],
    comparison: {
      title: 'Azure Data Factory vs Fabric Data Factory',
      leftName: 'Azure Data Factory (ADF)',
      rightName: 'Microsoft Fabric Data Factory',
      rows: [
        ['Platform model', 'Standalone Azure PaaS service billed per run/DIU', 'Built-in SaaS experience inside Microsoft Fabric capacity'],
        ['Storage target', 'Primary integration with ADLS Gen2, Blob & Azure SQL', 'Native OneLake integration with Lakehouse & Warehouse'],
        ['Transform UI', 'Mapping Data Flows (Spark clusters managed by ADF)', 'Dataflows Gen2 (Power Query) & Fabric notebooks'],
        ['CI/CD flow', 'Git integration + ARM template release pipelines', 'Fabric Git integration + Deployment Pipelines'],
        ['On-prem access', 'Self-Hosted Integration Runtime (SHIR)', 'On-Premises Data Gateway']
      ],
      verdict: 'Choose ADF when your platform is Azure-native (ADLS + Databricks + Synapse) with granular Azure billing and SHIR. Choose Fabric Data Factory when your analytics live inside unified Fabric workspaces and OneLake.'
    },
    codeSnippet: {
      title: 'Dynamic ADF expression for date-partitioned Bronze paths',
      lang: 'json',
      code: `{
  "folderPath": "@concat('bronze/', item().source_schema, '/', item().table_name,
    '/year=', formatDateTime(pipeline().parameters.windowStart, 'yyyy'),
    '/month=', formatDateTime(pipeline().parameters.windowStart, 'MM'),
    '/day=', formatDateTime(pipeline().parameters.windowStart, 'dd'))",
  "fileName": "@concat(item().table_name, '_', formatDateTime(pipeline().parameters.windowStart, 'yyyyMMdd'), '.parquet')",
  "watermarkQuery": "@concat('SELECT * FROM ', item().source_schema, '.', item().table_name,
    ' WHERE updated_at > ''', item().last_watermark, ''' AND updated_at <= ''',
    variables('newWatermark'), '''')"
}`,
      note: 'Parameterized expressions let a single Lookup + ForEach + Copy pipeline serve dozens of tables cleanly instead of cloning separate pipelines.'
    },
    schema: [['config_id', 'INT (PK)', 'Metadata control row identifier'], ['source_schema', 'VARCHAR(50)', 'Source database schema name'], ['table_name', 'VARCHAR(100)', 'Source table to copy dynamically'], ['watermark_col', 'VARCHAR(50)', 'Incremental timestamp or ID column'], ['last_watermark', 'DATETIME2', 'Last successfully committed high-water mark']],
    extraProjects: [
      { title: 'REST API Paginated Ingestion Pipeline in ADF', level: 'Intermediate', stack: 'ADF Web/Copy · Pagination Rules · ADLS Gen2 · Key Vault', flow: 'Auth token → Paginated Copy → Raw JSON Bronze → Audit log', challenge: 'Handling dynamic cursor tokens, API rate limits and token expiry safely.', outcome: 'Zero-secret API extractor archiving immutable raw JSON slices by date.' },
      { title: 'Tumbling Window Backfill & Alerting Framework', level: 'Production', stack: 'ADF Tumbling Window · Self-Dependency · Stored Proc · Azure Monitor', flow: 'Hourly window trigger → Copy slice → Row-count check → Alert on mismatch', challenge: 'Replaying missed historical hours strictly in chronological order.', outcome: 'Automated recovery workflow with Teams/email alert diagnostics.' }
    ],
    mistakes: [
      ['Cloning 40 separate copy pipelines instead of using metadata tables', 'Build one parameterized master pipeline driven by a control table + ForEach loop.'],
      ['Using parallel ForEach blindly on fragile source OLTP databases', 'Cap batchCount intentionally (e.g., 4–8) to avoid overloading operational SQL servers.'],
      ['Updating the watermark before the Copy activity finishes', 'Commit the new high-water mark only inside the On-Success branch after validation.'],
      ['Forgetting dynamic parameterization on linked services', 'Parameterize server, database and container names so Dev/Test/Prod share clean code.'],
      ['Relying on Mapping Data Flows for simple column copies', 'Use Copy Activity for faithful movement; reserve Spark/Data Flows for complex transforms.'],
      ['Leaving Activity failure paths unhandled', 'Attach On-Failure logging to capture runId, table name and exact error JSON.']
    ],
    interviewQas: [
      ['Explain linked services, datasets, pipelines and integration runtimes.', 'Linked services define connection info and auth; datasets define data location/schema; pipelines group activities and dependencies; integration runtimes provide the compute/network path executing those activities.'],
      ['How do you prevent duplicate rows when rerunning a failed ADF job?', 'Use upper and lower watermark bounds, write each slice to a deterministic partitioned file name (overwrite mode) or merge inside Databricks/SQL before advancing the watermark table.'],
      ['When would you choose Tumbling Window triggers over Schedule triggers?', 'Tumbling Window triggers maintain state for contiguous, non-overlapping time slices with built-in self-dependency, retry and backfill control — ideal for hourly/daily historical ingestion.'],
      ['What is the maximum number of items a Lookup activity can return?', 'Lookup returns up to 5,000 rows or 4 MB of JSON output. For larger control lists, split metadata into batches or iterate over partitions via child pipelines.'],
      ['How does a Self-Hosted Integration Runtime stay secure?', 'SHIR initiates outbound HTTPS connections to Azure, avoiding inbound firewall holes, and stores encrypted credentials while pulling secrets from Key Vault at runtime.'],
      ['What is the difference between ForEach sequential and parallel mode?', 'Sequential executes one item at a time (useful for ordered dependencies or strict source load limits). Parallel runs up to 50 iterations concurrently (batchCount default 20) to maximize throughput.']
    ],
    roles: ['Azure Data Factory Developer', 'ETL / Integration Engineer', 'Azure Data Engineer', 'Cloud Migration Specialist', 'Data Pipeline Developer']
  },

  'Azure Data Lake Storage': {
    useCases: [
      ['Multi-Zone Analytics', 'Enterprise Bronze / Silver / Gold Data Lake', 'Structure petabyte-scale object storage with hierarchical namespaces, fast directory renames and predictable retention policies across business units.', 'Eliminates flat-blob sprawl and simplifies Spark/SQL discovery.'],
      ['FinTech Compliance', 'Immutable Audit & Archival Storage', 'Store raw regulatory extracts in cool/archive tiers with soft delete, versioning and RBAC boundaries to cut long-term storage expenses.', 'Balances fast query access for hot data with low-cost multi-year retention.'],
      ['Cross-Team Sharing', 'ADLS Gen2 + Fabric OneLake Shortcuts', 'Keep authoritative Delta tables inside ADLS Gen2 while exposing zero-copy shortcuts to analytics teams in Microsoft Fabric.', 'Removes redundant data copies and conflicting dashboard totals.'],
      ['Security Engineering', 'Folder-Level POSIX ACL Governance', 'Apply fine-grained read/execute permissions per domain folder alongside Entra ID security groups without duplicating containers.', 'Protects sensitive PII folders while letting analysts query Gold freely.']
    ],
    comparison: {
      title: 'ADLS Gen2 vs Standard Azure Blob Storage',
      leftName: 'ADLS Gen2 (HNS Enabled)',
      rightName: 'Flat Blob Storage',
      rows: [
        ['Namespace', 'True hierarchical directory tree (folders are real)', 'Flat container + virtual "/" prefixes inside blob names'],
        ['Rename / delete cost', 'Atomic O(1) directory rename & delete', 'Expensive copy-and-delete for every blob under a prefix'],
        ['Access control', 'Azure RBAC + granular POSIX ACLs down to file level', 'Container/blob-level RBAC and SAS tokens only'],
        ['Analytics speed', 'Optimized for Spark, Databricks, Synapse & Fabric', 'Higher metadata scan latency for large nested lakes'],
        ['Best use case', 'Medallion data lakes, Delta Lake & big-data pipelines', 'Images, PDFs, backups, web static files & simple drops']
      ],
      verdict: 'Always enable Hierarchical Namespace (ADLS Gen2) for analytics data lakes, Delta Lake and Spark workloads — atomic directory operations and ACLs prevent severe performance and governance issues later.'
    },
    codeSnippet: {
      title: 'Recommended ADLS Gen2 medallion path & partitioning layout',
      lang: 'text',
      code: `abfss://lake@<storageaccount>.dfs.core.windows.net/
├── bronze/                          # Immutable raw extracts (retention: 90d Hot -> Cool)
│   └── erp/orders/ingest_date=2026-12-25/orders_20261225.parquet
├── silver/                          # Cleaned, typed, deduplicated Delta tables
│   └── commerce/orders/             # _delta_log/ + year=2026/month=12/*.parquet
├── gold/                            # Curated star-schema data products & KPIs
│   └── finance/daily_revenue/       # Optimized for Synapse / Databricks SQL / Direct Lake
└── quarantine/                      # Malformed/rejected records with error reason column
    └── erp/orders/error_date=2026-12-25/`,
      note: 'Prefer lowercase, no-space folder names and consistent Hive-style partition keys (year=YYYY/month=MM) so Spark, SQL and Fabric engines prune partitions automatically.'
    },
    schema: [['container_name', 'STRING', 'bronze, silver, gold or quarantine'], ['domain', 'STRING', 'Owning business domain (e.g., finance, retail)'], ['dataset_name', 'STRING', 'Canonical table or feed name'], ['partition_key', 'STRING', 'Low-cardinality column (e.g., year/month)'], ['access_group', 'STRING', 'Entra ID group mapped to POSIX ACLs']],
    extraProjects: [
      { title: 'ADLS Gen2 Security & POSIX ACL Governance Matrix', level: 'Intermediate', stack: 'ADLS Gen2 · Entra ID · RBAC · POSIX ACLs · Private Endpoints', flow: 'Identity groups → Default ACLs → Folder isolation → Access audit', challenge: 'Understanding execute-bit traversal rules and why RBAC overrides ACL denies.', outcome: 'Least-privilege permission blueprint verified with masked vs raw reader tests.' },
      { title: 'Automated Data Lake Cost & Lifecycle Tiering Policy', level: 'Production', stack: 'ADLS Lifecycle Mgmt · Blob Tiers · Diagnostic Logs · FinOps', flow: 'File age metrics → Hot→Cool→Archive rules → Delete expired temp', challenge: 'Moving cold Bronze logs without disrupting Delta Lake Time Travel reads.', outcome: 'Lifecycle JSON policy lowering archival storage cost while protecting SLAs.' }
    ],
    mistakes: [
      ['Leaving Hierarchical Namespace disabled on a new analytics account', 'Enable HNS at creation time — it powers atomic renames, ACLs and Spark speed.'],
      ['Over-partitioning by high-cardinality columns like order_id or timestamp', 'Partition only by low-cardinality keys like year/month or date for large datasets.'],
      ['Granting Storage Blob Data Owner to every analyst and pipeline', 'Assign minimal Reader/Contributor roles scoped to containers and Entra groups.'],
      ['Skipping execute (x) permission on parent folders when setting ACLs', 'Users need execute permission along the entire parent path to traverse to a subfolder.'],
      ['Using account keys in notebooks instead of Managed Identity', 'Authenticate via Entra ID / Managed Identity and disable shared-key access where possible.'],
      ['Ignoring orphan files and old temp folders after failed jobs', 'Set lifecycle cleanup rules for staging paths and run Delta VACUUM cautiously.']
    ],
    interviewQas: [
      ['What is the key difference between RBAC and POSIX ACLs in ADLS Gen2?', 'RBAC applies coarse-grained permissions at the account/container scope, while ACLs grant fine-grained read/write/execute permissions on individual folders and files. RBAC is evaluated first.'],
      ['Why is atomic directory rename important for Spark and Delta workloads?', 'When committing output directories, Spark moves staging files into target paths. Without HNS, renaming a folder copies every object one by one, risking partial reads and slow commits.'],
      ['What file format should you choose in Bronze vs Silver/Gold?', 'Keep Bronze faithful to source (JSON/CSV/Parquet) for auditability. Store Silver and Gold as Delta Lake (compressed Parquet + transaction log) for ACID reliability and fast reads.'],
      ['How do access tiers (Hot, Cool, Cold, Archive) affect cost and latency?', 'Hot minimizes access cost for active data; Cool/Cold lower storage price with higher read fees; Archive is cheapest for compliance history but requires rehydration before reading.'],
      ['What is the execute bit rule in ADLS ACLs?', 'To read a leaf file, an identity needs execute (x) permission on every ancestor directory from root down to the parent folder, plus read (r) on the target file itself.'],
      ['How do OneLake shortcuts work with ADLS Gen2?', 'Shortcuts create virtual pointers inside Microsoft Fabric that reference ADLS Gen2 containers directly using secure credentials — zero data duplication and one authoritative copy.']
    ],
    roles: ['Cloud Data Engineer', 'Azure Data Engineer', 'Cloud Storage Architect', 'Data Governance Engineer', 'Platform Engineer']
  },

  'Azure Synapse Analytics': {
    useCases: [
      ['Enterprise BI Warehousing', 'Central Star-Schema Financial Warehouse', 'Serve hundreds of concurrent executive dashboards and regulatory SQL reports using governed star schemas and workload management.', 'Keeps critical financial queries responsive during heavy ETL windows.'],
      ['Serverless Lake Exploration', 'Ad-Hoc SQL over ADLS Gen2 Parquet & Delta', 'Query raw and curated lake files directly with Serverless SQL OPENROWSET views without provisioning or paying for idle clusters.', 'Gives analysts instant SQL access over newly landed data files.'],
      ['Hybrid Analytics', 'Single-Workspace Ingestion + SQL Serving', 'Combine Synapse Pipelines, Spark pools and SQL pools inside one governed Azure workspace for teams consolidating analytics.', 'Simplifies asset discovery and Entra ID security checks.'],
      ['Platform Modernization', 'Synapse-to-Fabric Warehouse Transition', 'Design clean T-SQL dimensional models and lakehouse patterns in Synapse that map seamlessly onto Microsoft Fabric Warehouse and Lakehouse.', 'Future-proofs skills and SQL codebases for modern SaaS analytics.']
    ],
    comparison: {
      title: 'Synapse Serverless SQL vs Dedicated SQL Pool',
      leftName: 'Serverless SQL Pool',
      rightName: 'Dedicated SQL Pool',
      rows: [
        ['Compute model', 'Pay-per-TB scanned, auto-scaled, zero idle billing', 'Reserved DWU capacity with pause/resume billing'],
        ['Storage', 'Reads ADLS Gen2 files (Parquet/CSV/Delta) in place', 'Stores relational tables inside managed MPP storage'],
        ['Best workload', 'Lake exploration, logical DW views, light BI feeds', 'Heavy enterprise DW, high-concurrency complex joins'],
        ['Distribution tuning', 'Automatic; focus on file sizing & partition pruning', 'Hash, Round-Robin or Replicated table distributions'],
        ['Fabric equivalent', 'Lakehouse SQL Analytics Endpoint', 'Microsoft Fabric Data Warehouse (T-SQL)']
      ],
      verdict: 'Start with Serverless SQL for flexible, cost-effective queries over ADLS Gen2 Parquet/Delta. Use Dedicated SQL (or migrate to Fabric Warehouse) when predictable high-concurrency enterprise warehousing demands managed MPP performance.'
    },
    codeSnippet: {
      title: 'Serverless SQL external view over partitioned ADLS Delta data',
      lang: 'sql',
      code: `-- Create a reusable Serverless SQL view over Silver/Gold Delta files
CREATE OR ALTER VIEW gold.vw_monthly_sales AS
SELECT
    order_year,
    region,
    COUNT(DISTINCT order_id) AS total_orders,
    SUM(amount_usd)          AS gross_revenue
FROM OPENROWSET(
    BULK 'https://<account>.dfs.core.windows.net/gold/sales/orders/',
    FORMAT = 'DELTA'
) AS rows
WHERE order_year >= 2024
GROUP BY order_year, region;`,
      note: 'Always push WHERE filters on partition columns and store Gold files as Parquet/Delta to minimize TB scanned and Serverless SQL query charges.'
    },
    schema: [['distribution_key', 'STRING', 'High-cardinality join column for HASH tables'], ['fact_sales_key', 'BIGINT', 'Surrogate key in fact table'], ['dim_date_key', 'INT (YYYYMMDD)', 'Integer key for fast range pruning'], ['net_amount', 'DECIMAL(14,2)', 'Additive revenue measure'], ['load_ts', 'DATETIME2', 'Batch audit timestamp']],
    extraProjects: [
      { title: 'Logical Data Warehouse with Synapse Serverless SQL', level: 'Intermediate', stack: 'Synapse Serverless · ADLS Gen2 · Delta · External Views · RBAC', flow: 'ADLS Parquet/Delta → OPENROWSET views → Semantic schema → BI reporting', challenge: 'Controlling cost-per-query while keeping external view schemas clean.', outcome: 'Zero-idle logical warehouse layer with documented TB-scanned benchmarks.' },
      { title: 'Dedicated SQL Distribution & Indexing Optimization Lab', level: 'Production', stack: 'Dedicated SQL Pool · HASH / REPLICATE · CCI · Statistics', flow: 'Slow skew query → Inspect distributions → Re-design keys → Benchmark', challenge: 'Eliminating Data Movement Services (DMS) shuffle operations during large joins.', outcome: 'Reproducible tuning report showing distribution fixes and reduced runtimes.' }
    ],
    mistakes: [
      ['Using HASH distribution on low-cardinality columns like gender or status', 'Pick high-cardinality, evenly distributed join keys (e.g., customer_id) to avoid skew.'],
      ['Loading small fact tables with Clustered Columnstore Indexes immediately', 'Use heap/round-robin staging for small tables; CCI shines above 60M+ rows across 60 distributions.'],
      ['Leaving Dedicated SQL pools running overnight in Dev environments', 'Automate pause/resume schedules to stop paying for idle DWU capacity.'],
      ['Running SELECT * over CSV files in Serverless SQL', 'Select explicit columns over compressed Parquet/Delta to slash TB scanned and cost.'],
      ['Skipping statistics updates after large bulk loads', 'Keep table statistics fresh so the MPP optimizer builds accurate distributed query plans.'],
      ['Using Replicated distribution on multi-hundred-GB fact tables', 'Reserve Replicated strictly for small dimension tables (< 2 GB) to prevent copy overhead.']
    ],
    interviewQas: [
      ['Explain the 3 table distribution types in Dedicated SQL Pool.', 'HASH spreads rows across 60 distributions by hashing a key (best for large facts). ROUND_ROBIN spreads evenly without join locality (best for staging). REPLICATE copies the whole table to every node (best for small dims).'],
      ['When should you use Synapse Serverless SQL over Dedicated SQL?', 'Use Serverless SQL for ad-hoc exploration, logical data warehouse views over ADLS Gen2 and variable workloads where you want zero idle cost. Use Dedicated SQL for predictable high-concurrency enterprise DW workloads.'],
      ['What is a Data Movement Service (DMS) shuffle?', 'When two joined HASH tables are distributed on different columns, Synapse moves rows across compute nodes via DMS to align matching keys — causing network latency if poorly designed.'],
      ['How do you reduce query cost in Serverless SQL?', 'Store data as Parquet/Delta instead of CSV, avoid SELECT *, filter on partition columns, and configure daily/weekly/monthly cost-control limits.'],
      ['How does Synapse relate to Microsoft Fabric?', 'Microsoft Fabric evolves Synapse concepts into a unified SaaS experience: Serverless SQL becomes the Lakehouse SQL Endpoint, Dedicated SQL evolves toward Fabric Warehouse, and Spark pools become Fabric Notebooks.'],
      ['Why is a surrogate integer date key preferred in star schemas?', 'Integer YYYYMMDD keys compress tightly, join faster across MPP nodes and support clean range partitioning without complex timezone conversions.']
    ],
    roles: ['Synapse Data Engineer', 'Azure Data Engineer', 'SQL Data Warehouse Engineer', 'BI Platform Architect', 'Analytics Engineer']
  },

  'Azure Databricks': {
    useCases: [
      ['High-Scale ETL', 'Unified Batch & Streaming Medallion Lakehouse', 'Process terabytes of JSON, CSV and Kafka/Event Hubs data through Auto Loader into ACID Delta tables powering BI and machine learning.', 'Replaces fragmented batch tools with one scalable Spark + Delta engine.'],
      ['ML Feature Prep', 'Clean Feature Tables for Fraud & Forecasting', 'Turn transactional Silver Delta tables into reproducible, versioned feature sets shared safely across data engineering and data science teams.', 'Speeds up model retraining with reliable historical Time Travel snapshots.'],
      ['Data Quality', 'Automated Quarantine & Expectation Pipelines', 'Validate incoming schemas, ranges and null thresholds inside PySpark/DLT jobs while routing corrupt records into quarantine tables for review.', 'Catches upstream breakage early without halting clean business records.'],
      ['SQL Analytics', 'Fast BI Serving via Databricks SQL Warehouses', 'Expose Gold star-schema tables through serverless SQL Warehouses with Photon acceleration and Unity Catalog fine-grained governance.', 'Brings low-latency SQL performance directly over open data lake files.']
    ],
    comparison: {
      title: 'Azure Databricks vs Azure Synapse Spark',
      leftName: 'Azure Databricks',
      rightName: 'Synapse Spark Pool',
      rows: [
        ['Core strength', 'Optimized Spark runtime (Photon), Delta Live Tables & ML', 'Tight built-in integration inside Synapse SQL workspaces'],
        ['Governance', 'Unity Catalog (tables, lineage, row/col masks, files)', 'Workspace RBAC + ADLS ACLs + Purview integration'],
        ['Compute options', 'All-purpose, Job clusters, Serverless SQL & Workflows', 'Serverless Apache Spark pools with auto-pause'],
        ['Ecosystem', 'Broad multi-cloud Lakehouse standard (AWS/Azure/GCP)', 'Azure-centric workspace transitioning toward Fabric'],
        ['Best fit', 'Heavy PySpark, streaming, ML, complex Delta lakes', 'Existing Synapse shops running light Spark notebooks']
      ],
      verdict: 'Choose Azure Databricks when PySpark performance, Photon SQL, Auto Loader, Unity Catalog and multi-cloud portability matter most. Use Synapse Spark or Fabric Notebooks when tight workspace unity dominates.'
    },
    codeSnippet: {
      title: 'Incremental Auto Loader ingestion into a Bronze Delta table',
      lang: 'python',
      code: `stream_df = (spark.readStream
    .format("cloudFiles")
    .option("cloudFiles.format", "json")
    .option("cloudFiles.schemaLocation", "abfss://meta@lake.dfs.core.windows.net/schemas/orders")
    .option("cloudFiles.schemaEvolutionMode", "rescue")
    .load("abfss://raw@lake.dfs.core.windows.net/orders/"))

(stream_df.writeStream
    .format("delta")
    .outputMode("append")
    .option("checkpointLocation", "abfss://meta@lake.dfs.core.windows.net/chk/orders_bronze")
    .trigger(availableNow=True)
    .toTable("bronze.orders_raw"))`,
      note: 'Using trigger(availableNow=True) gives you Auto Loader’s checkpointed, exactly-once incremental tracking at cheap batch job-cluster prices.'
    },
    schema: [['_rescued_data', 'STRING', 'Unexpected/corrupt fields captured by Auto Loader'], ['event_id', 'STRING', 'Unique source event key for dedup'], ['payload_json', 'STRUCT', 'Parsed nested JSON attributes'], ['_ingest_ts', 'TIMESTAMP', 'Bronze arrival audit timestamp'], ['_source_file', 'STRING', 'Original ADLS file path for lineage']],
    extraProjects: [
      { title: 'Auto Loader Incremental JSON-to-Delta Lakehouse', level: 'Intermediate', stack: 'Auto Loader · Rescue Data · Delta Lake · Workflows', flow: 'Raw JSON drops → Auto Loader → Bronze Delta → Silver parse → Gold agg', challenge: 'Evolving nested JSON schemas safely without breaking downstream jobs.', outcome: 'Scheduled job-cluster workflow with automatic checkpoint state and alerts.' },
      { title: 'Unity Catalog Governance & Multi-Environment CI/CD', level: 'Production', stack: 'Unity Catalog · DABs · GitHub Actions · Delta Live', flow: 'Git PR → Bundle validate → Dev catalog run → Prod release', challenge: 'Isolating Dev, Test and Prod tables cleanly with row-level masking.', outcome: 'Automated deployment bundle separating compute configs from notebook logic.' }
    ],
    mistakes: [
      ['Running scheduled production jobs on expensive All-Purpose clusters', 'Switch scheduled Workflows to ephemeral Job clusters (lower DBU rate & cleaner isolation).'],
      ['Calling .collect() or .toPandas() on multi-GB Spark DataFrames', 'Keep aggregations inside Spark executors; only collect tiny summary rows to the driver.'],
      ['Using plain Python UDFs instead of built-in spark.sql.functions', 'Built-in functions run natively in JVM/Photon without costly Python serialization.'],
      ['Forgetting checkpointLocation or deleting it during code changes', 'Version checkpoints carefully in persistent ADLS storage to preserve exactly-once state.'],
      ['Leaving auto-termination off on interactive dev clusters', 'Set aggressive auto-termination (e.g., 15–30 minutes) to prevent idle cloud spend.'],
      ['Ignoring skew visible in the Spark UI stage task durations', 'Enable AQE, broadcast small lookup tables or salt heavily skewed join keys.']
    ],
    interviewQas: [
      ['How does Auto Loader differ from standard spark.read.json()?', 'Auto Loader tracks already-processed files incrementally using RocksDB checkpoints and cloud notifications/listing, handling millions of files and schema drift automatically without re-scanning old directories.'],
      ['What does trigger(availableNow=True) do in Structured Streaming?', 'It processes all currently available unprocessed data in micro-batches and then shuts down the cluster — giving you incremental streaming semantics at batch cost.'],
      ['Why use Job clusters instead of All-Purpose clusters for production?', 'Job clusters cost significantly less per DBU, start cleanly for each run, prevent leftover library/state contamination and auto-terminate immediately when the job finishes.'],
      ['What problems does Unity Catalog solve?', 'Unity Catalog provides a centralized 3-level namespace (catalog.schema.table) with RBAC, row/column masking, automated table/column lineage and unified governance across workspaces.'],
      ['How does schemaEvolutionMode="rescue" protect a Bronze layer?', 'Unexpected columns or mismatched types are captured inside a `_rescued_data` JSON column instead of crashing the pipeline or silently dropping raw data.'],
      ['When should you enable Liquid Clustering vs classic Z-ORDER/partitioning?', 'Liquid Clustering (newer Delta tables) automatically adapts data layout as query patterns and data volumes evolve, avoiding rigid static partition mistakes and small-file traps.']
    ],
    roles: ['Azure Databricks Engineer', 'PySpark Data Engineer', 'Lakehouse Engineer', 'Big Data Engineer', 'Azure Data Engineer']
  },

  'Azure SQL Database': {
    useCases: [
      ['Pipeline Control Plane', 'Metadata & Watermark Control Store', 'Store active table lists, high-water marks, run logs, error messages and row-count reconciliation metrics for ADF and Fabric pipelines.', 'Enables reliable restarts, SLA audits and single-table backfills.'],
      ['Gold Serving Layer', 'Low-Latency App & Reporting Database', 'Serve curated Gold KPIs, customer summaries and operational dashboards with predictable indexing and sub-second point lookups.', 'Decouples BI/application traffic from heavy Spark ETL clusters.'],
      ['SaaS Applications', 'Multi-Tenant Operational Backend', 'Run ACID transactional applications with Row-Level Security (RLS), Dynamic Data Masking and automated point-in-time backups.', 'Protects tenant isolation and minimizes operational DBA overhead.'],
      ['Hybrid Integration', 'OLTP Source to Cloud Data Lake', 'Configure Change Tracking or temporal tables so downstream cloud ingestion captures inserts, updates and deletes efficiently.', 'Eliminates heavy full-table scans on live production systems.']
    ],
    comparison: {
      title: 'Azure SQL Database vs Fabric Data Warehouse',
      leftName: 'Azure SQL Database (OLTP)',
      rightName: 'Fabric Data Warehouse (OLAP)',
      rows: [
        ['Workload type', 'Transactional inserts, updates, lookups & control tables', 'Analytical aggregations, historical scans & star schemas'],
        ['Storage engine', 'Rowstore B-tree indexes (+ optional columnstore)', 'Distributed Parquet/Delta files inside OneLake'],
        ['Best data size', 'GBs to a few TB of hot operational records', 'Hundreds of GBs to petabytes of analytical history'],
        ['Integration', 'Ideal source/metadata store for ADF & app APIs', 'Ideal Gold serving layer for Power BI Direct Lake'],
        ['Key strength', 'High concurrency, constraints, FKs & low-latency writes', 'Massive parallel read scans & lakehouse interoperability']
      ],
      verdict: 'Use Azure SQL Database for transactional apps, pipeline metadata/watermark control tables and small hot serving marts. Use Fabric Data Warehouse (or Synapse/Databricks SQL) for large-scale analytical reporting.'
    },
    codeSnippet: {
      title: 'Idempotent watermark update & audit log procedure',
      lang: 'sql',
      code: `CREATE OR ALTER PROCEDURE ctrl.usp_complete_pipeline_run
    @table_name     VARCHAR(100),
    @new_watermark  DATETIME2,
    @rows_copied    BIGINT,
    @run_id         VARCHAR(64)
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRANSACTION;
        INSERT INTO ctrl.pipeline_run_log (run_id, table_name, rows_copied, status, logged_at)
        VALUES (@run_id, @table_name, @rows_copied, 'SUCCEEDED', SYSUTCDATETIME());

        UPDATE ctrl.table_metadata
        SET last_watermark = @new_watermark,
            last_run_id    = @run_id,
            updated_at     = SYSUTCDATETIME()
        WHERE table_name = @table_name
          AND @new_watermark >= last_watermark;
    COMMIT TRANSACTION;
END;`,
      note: 'Wrapping the audit insert and watermark update inside one transaction ensures your control store never advances out of sync with logged runs.'
    },
    schema: [['run_id', 'VARCHAR(64) (PK)', 'ADF or Fabric pipeline execution ID'], ['table_name', 'VARCHAR(100)', 'Ingested table reference'], ['rows_copied', 'BIGINT', 'Source-to-sink reconciled row count'], ['status', 'VARCHAR(20)', 'RUNNING, SUCCEEDED or FAILED'], ['logged_at', 'DATETIME2', 'UTC completion timestamp']],
    extraProjects: [
      { title: 'Azure SQL Change Tracking Incremental Extraction Lab', level: 'Intermediate', stack: 'Azure SQL · Change Tracking · T-SQL · Watermarks', flow: 'OLTP writes → Change Tracking table → Delta query → Downstream lake', challenge: 'Capturing hard DELETE operations cleanly without missing records.', outcome: 'Lightweight CDC-style query feed verified across insert, update and delete tests.' },
      { title: 'Query Tuning & Row-Level Security Hardening Project', level: 'Production', stack: 'Execution Plans · Covering Indexes · Query Store · RLS', flow: 'Slow query → Plan analysis → Covering index → Tenant RLS test', challenge: 'Cutting logical reads and key lookups while enforcing strict tenant isolation.', outcome: 'Before/after Query Store metrics plus verified least-privilege user scripts.' }
    ],
    mistakes: [
      ['Using VARCHAR(MAX) for every string column and index key', 'Size columns accurately so memory grants, row density and index seeks stay fast.'],
      ['Omitting covering INCLUDE columns on hot lookup queries', 'Add missing non-key columns with INCLUDE to eliminate expensive Key Lookups.'],
      ['Wrapping indexed columns inside functions in WHERE clauses', 'Keep predicates sargable (e.g., `dt >= @start AND dt < @end` instead of `YEAR(dt) = 2026`).'],
      ['Updating metadata watermarks outside a transaction', 'Pair audit log inserts and watermark updates inside BEGIN/COMMIT TRANSACTION.'],
      ['Leaving firewall rules open to 0.0.0.0–255.255.255.255', 'Restrict access with Private Endpoints, Entra ID authentication and least privilege.'],
      ['Ignoring Query Store regressions after schema changes', 'Monitor Query Store wait stats and plan changes proactively in production.']
    ],
    interviewQas: [
      ['What is the difference between Clustered and Non-Clustered indexes?', 'A table can have only one Clustered index because it determines physical row sort order. Non-Clustered indexes maintain separate B-tree structures pointing back to the clustered key (or RID).'],
      ['What makes a SQL WHERE predicate sargable?', 'A predicate is sargable (Search ARGument-able) when the optimizer can seek an index directly — avoiding functions like YEAR(col) or leading wildcards like LIKE "%abc".'],
      ['How does Row-Level Security (RLS) protect multi-tenant data?', 'RLS attaches a predicate function directly to a table so every SELECT/UPDATE/DELETE filters rows automatically based on session context or Entra ID identity.'],
      ['When would you use Azure SQL Change Tracking vs CDC?', 'Change Tracking is lightweight and tells you which rows changed (by PK) since a version number. CDC records every intermediate column value change over time inside history tables.'],
      ['Why is Azure SQL great as a pipeline control store?', 'Fast transactional updates, primary keys, stored procedures and native ADF/Fabric connectors make it ideal for storing watermarks, active table configs and audit logs.'],
      ['How do you diagnose a slow query in Azure SQL?', 'Inspect the actual execution plan for scans, key lookups, spills or high estimated-vs-actual row mismatches, and review Query Store for CPU, duration and logical reads.']
    ],
    roles: ['Azure SQL Developer', 'Database Engineer', 'SQL / ETL Developer', 'Azure Data Engineer', 'Database Administrator']
  }
};
