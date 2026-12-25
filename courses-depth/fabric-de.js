export const fabricDeDepth = {
  'Microsoft Fabric Fundamentals': {
    useCases: [
      ['Unified Analytics', 'Consolidating Fragmented BI & Data Silos', 'Bring pipelines, notebooks, lakehouses, warehouses and Power BI reports inside one SaaS workspace backed by OneLake.', 'Removes glue code across separate Azure storage and compute portals.'],
      ['Cross-Cloud Reporting', 'Zero-Copy Shortcuts for Executive Dashboards', 'Connect existing ADLS Gen2 or AWS S3 datasets via OneLake shortcuts so analysts explore live data without extra ETL copies.', 'Shortens time-to-insight from weeks to hours.'],
      ['Departmental Domains', 'Self-Service Analytics Governance', 'Group Finance, Sales and HR workspaces into governed Fabric domains with role-based permissions and sensitivity labels.', 'Balances team agility with centralized data protection.'],
      ['Team Onboarding', 'Fast Sandbox for DP-700 Learners', 'Spin up standardized dev workspaces, sample lakehouses and SQL endpoints with zero cluster networking overhead.', 'Lets new engineers practice end-to-end patterns immediately.']
    ],
    comparison: {
      title: 'Microsoft Fabric vs Traditional Azure Analytics Stack',
      leftName: 'Microsoft Fabric (SaaS)',
      rightName: 'Traditional Azure PaaS',
      rows: [
        ['Setup effort', 'Unified SaaS portal, minimal infrastructure wiring', 'Separate services (ADF, ADLS, Databricks, Synapse)'],
        ['Storage layer', 'OneLake tenant-wide single copy (Delta-Parquet)', 'Per-account ADLS Gen2 containers across teams'],
        ['Billing model', 'Single shared Capacity (F-SKUs) across workloads', 'Individual meters per service, cluster and runtime'],
        ['Best fit', 'Integrated analytics teams & Microsoft-first orgs', 'Custom networking, heavy ML & multi-cloud flexibility'],
        ['Key governance', 'Workspaces, Domains, Purview labels & Git', 'Subscriptions, Resource Groups, RBAC & Private Links']
      ],
      verdict: 'Microsoft Fabric shines when organizations want unified ingestion, engineering, warehousing and Direct Lake BI with minimal infrastructure overhead. Traditional Azure PaaS stays ideal for highly customized infrastructure or multi-cloud ecosystems.'
    },
    codeSnippet: {
      title: 'Checking files and tables inside a Fabric Lakehouse notebook',
      lang: 'python',
      code: `# OneLake relative paths work directly inside any attached Fabric Lakehouse
raw_df = (spark.read
          .option("header", "true")
          .option("inferSchema", "false")
          .csv("Files/raw/sales_2026.csv"))

# Persist as a managed V-Order Delta table accessible via SQL Endpoint
(raw_df.write
    .format("delta")
    .mode("overwrite")
    .saveAsTable("bronze_sales"))

spark.sql("SELECT COUNT(*) AS row_count FROM bronze_sales").show()`,
      note: 'Any managed Delta table written to Tables/ is automatically queryable from the Lakehouse SQL Analytics Endpoint and Power BI Direct Lake.'
    },
    schema: [['workspace_name', 'STRING', 'Logical Dev / Test / Prod container'], ['domain_name', 'STRING', 'Business ownership grouping'], ['item_type', 'STRING', 'Lakehouse, Warehouse, Pipeline, Notebook'], ['role', 'STRING', 'Admin, Member, Contributor or Viewer'], ['capacity_sku', 'STRING', 'Shared Fabric compute unit (e.g., F2–F64)']],
    extraProjects: [
      { title: 'First Fabric Workspace & Domain Governance Blueprint', level: 'Beginner', stack: 'Workspaces · Domains · Roles · OneLake Explorer', flow: 'Create domains → Assign roles → Connect sample data → Verify access', challenge: 'Designing clean separation between Dev, Test and Prod workspaces.', outcome: 'Documented workspace governance matrix with least-privilege role mapping.' },
      { title: 'CSV-to-Direct-Lake End-to-End Starter App', level: 'Intermediate', stack: 'Fabric Pipeline · Lakehouse · SQL Endpoint · Direct Lake', flow: 'Upload CSV → Load Delta table → Query T-SQL → Semantic model', challenge: 'Comparing Copy Activity vs Dataflows Gen2 for small initial loads.', outcome: 'Working starter lakehouse verified with reconciled SQL counts.' }
    ],
    mistakes: [
      ['Putting Dev, Test and Prod items inside the same workspace', 'Separate environments by workspace and connect Git / Deployment Pipelines.'],
      ['Granting Admin role to every developer in a team workspace', 'Assign Contributor for build work and reserve Admin for governance owners.'],
      ['Uploading raw CSVs directly into Tables/ instead of Files/', 'Land raw files under Files/ and load curated Delta tables into Tables/.'],
      ['Ignoring Fabric Capacity metrics until throttling appears', 'Review Capacity Metrics app regularly to spot heavy notebooks or refreshes.'],
      ['Copying ADLS data repeatedly instead of evaluating shortcuts', 'Use OneLake shortcuts when existing Delta/Parquet data can be queried in place.'],
      ['Skipping naming conventions for workspaces and items', 'Adopt clear prefixes (e.g., lh_sales_bronze, wh_finance_gold, pl_ingest_erp).']
    ],
    interviewQas: [
      ['What is Microsoft Fabric in simple terms?', 'Microsoft Fabric is an end-to-end SaaS analytics platform unifying data movement, data engineering, warehousing, real-time intelligence and BI over a single OneLake storage foundation.'],
      ['What are the four workspace roles in Fabric?', 'Admin (full control), Member (manage content & share), Contributor (create/edit items) and Viewer (read-only access to reports and published items).'],
      ['What is the difference between Files/ and Tables/ in a Lakehouse?', 'Files/ stores unmanaged raw or semi-structured files (CSV, JSON, Parquet). Tables/ stores managed Delta Lake tables automatically exposed to the SQL Endpoint and Direct Lake.'],
      ['What is a Fabric Capacity (F-SKU)?', 'A shared pool of compute power (Capacity Units) billed centrally and consumed across pipelines, Spark notebooks, warehouses and semantic models.'],
      ['How do Fabric Domains help large organizations?', 'Domains group related workspaces by business unit (e.g., Finance, Sales) so teams discover assets cleanly and apply delegated governance policies.'],
      ['Why is Delta-Parquet the universal format inside OneLake?', 'One universal open table format lets Spark, T-SQL, KQL and Power BI Direct Lake all read the exact same data without duplicate format conversions.']
    ],
    roles: ['Microsoft Fabric Engineer', 'Analytics Engineer', 'Data Analyst transitioning to DE', 'BI / Fabric Developer', 'Cloud Data Engineer']
  },

  'Microsoft Fabric Data Engineering': {
    useCases: [
      ['Unified Lakehouse', 'Enterprise Medallion Platform in OneLake', 'Ingest ERP, CRM and API data via Fabric Data Factory, curate Bronze/Silver/Gold Delta tables with PySpark notebooks and serve directly to BI.', 'Cuts architecture sprawl by replacing multiple separate cloud portals.'],
      ['Zero-Copy Federation', 'Connecting Multi-Cloud Lakes with Shortcuts', 'Reference ADLS Gen2 and Amazon S3 buckets inside a single Fabric Lakehouse so global teams run unified Spark and SQL joins.', 'Avoids redundant ETL duplication and stale multi-cloud copies.'],
      ['Automated Ops', 'Git-Backed Multi-Stage Deployment Pipelines', 'Promote notebooks, lakehouse metadata and pipelines cleanly across Dev → Test → Prod with automated smoke checks.', 'Reduces manual studio edits and broken production releases.'],
      ['Performance Serving', 'Direct Lake Executive Reporting Pipelines', 'Optimize Gold Delta tables with V-Order and compaction so executive Power BI models stay blazing fast with near-zero import delays.', 'Eliminates long scheduled dataset refresh bottlenecks.']
    ],
    comparison: {
      title: 'Fabric Data Engineering vs Azure Databricks Engineering',
      leftName: 'Fabric Data Engineering',
      rightName: 'Azure Databricks',
      rows: [
        ['Platform style', 'All-in-one SaaS integrated with Power BI & OneLake', 'Dedicated Lakehouse compute & ML platform'],
        ['Storage', 'Managed OneLake (single Delta-Parquet copy)', 'Customer ADLS Gen2 with Unity Catalog'],
        ['SQL serving', 'Lakehouse SQL Endpoint & Fabric Warehouse', 'Databricks SQL Warehouses (Photon)'],
        ['ML & AI depth', 'Growing Fabric Data Science + MLflow support', 'Industry-leading deep ML, vector & model ops'],
        ['Cert path', 'DP-700 Fabric Data Engineer Associate', 'Databricks Data Engineer Associate/Pro']
      ],
      verdict: 'Fabric Data Engineering excels for Microsoft-centric analytics teams seeking seamless OneLake + Direct Lake delivery. Azure Databricks shines for compute-intensive Spark, custom networking and mature MLOps.'
    },
    codeSnippet: {
      title: 'Medallion Silver MERGE with V-Order optimization in Fabric',
      lang: 'python',
      code: `from delta.tables import DeltaTable
from pyspark.sql import functions as F

silver_df = (spark.table("bronze_orders")
    .filter(F.col("order_id").isNotNull())
    .withColumn("order_date", F.to_date("order_ts"))
    .dropDuplicates(["order_id"]))

target = DeltaTable.forName(spark, "silver_orders")
(target.alias("t")
    .merge(silver_df.alias("s"), "t.order_id = s.order_id")
    .whenMatchedUpdateAll()
    .whenNotMatchedInsertAll()
    .execute())

# Keep Delta files compact and V-Order ready for Direct Lake
spark.sql("OPTIMIZE silver_orders VORDER")`,
      note: 'Enabling V-Order on Gold and Silver Delta tables speeds up both SQL Analytics Endpoint queries and Power BI Direct Lake reads significantly.'
    },
    schema: [['order_id', 'STRING', 'Unique transaction identifier'], ['customer_sk', 'BIGINT', 'Surrogate dimension key in Silver/Gold'], ['order_date', 'DATE', 'Partition/filter key for BI slices'], ['net_revenue', 'DECIMAL(14,2)', 'Validated sales measure'], ['_batch_id', 'STRING', 'Pipeline lineage identifier']],
    extraProjects: [
      { title: 'OneLake Multi-Workspace Medallion Architecture Build', level: 'Intermediate', stack: 'OneLake · Fabric DF · PySpark · Delta Lake · V-Order', flow: 'Shortcuts/Copy → Bronze LH → Silver Notebook → Gold Star Schema', challenge: 'Isolating raw Bronze access from business analysts querying Gold.', outcome: 'Three-tier workspace layout with reconciled KPIs and Direct Lake model.' },
      { title: 'Fabric Git Integration & Deployment Pipeline Workflow', level: 'Production', stack: 'Azure DevOps Git · Deployment Pipelines · Params · Alerts', flow: 'Feature branch → PR review → Test deploy → Prod smoke check', challenge: 'Parameterizing Lakehouse connections across Dev, Test and Prod stages.', outcome: 'Zero-manual-edit promotion guide with rollback checklist.' }
    ],
    mistakes: [
      ['Putting Bronze, Silver and Gold logic into one giant notebook', 'Modularize ingestion, cleaning, transformation and quality checks into clear stages.'],
      ['Running high-concurrency BI queries on unoptimized small files', 'Run scheduled OPTIMIZE + VORDER maintenance on Gold Delta tables.'],
      ['Hardcoding workspace GUIDs inside PySpark notebook paths', 'Use relative lakehouse paths or parameterized notebook environment configs.'],
      ['Forgetting to check Spark Starter Pool vs custom pool settings', 'Tune autoscaling and executor sizes to balance job speed and Capacity Units (CUs).'],
      ['Ignoring OneLake data-access roles when sharing Gold tables', 'Grant SQL Endpoint / Read-only access cleanly instead of full Contributor rights.'],
      ['Treating DP-700 prep as theory only without building labs', 'Build real pipelines, Delta merges, KQL queries and monitoring alerts hands-on.']
    ],
    interviewQas: [
      ['Explain the end-to-end medallion flow inside Microsoft Fabric.', 'Land immutable raw files into Bronze Files/ or tables via Fabric Data Factory/shortcuts, clean/dedup/merge into Silver Delta tables via PySpark, and expose optimized Gold star schemas for SQL/Direct Lake.'],
      ['What is V-Order in Microsoft Fabric?', 'V-Order is a write-time Parquet optimization applying sorting, row-group distribution and encoding so Direct Lake, SQL Endpoints and Spark read Delta tables substantially faster.'],
      ['How do you avoid duplicating data across Fabric workspaces?', 'Use OneLake shortcuts to reference managed Bronze/Silver tables across workspaces instead of copying files repeatedly.'],
      ['What is the role of Fabric Deployment Pipelines?', 'They promote workspace items across Development, Test and Production stages while applying environment-specific rules and parameters cleanly.'],
      ['How do you diagnose a slow PySpark notebook in Fabric?', 'Review the Spark UI Stages/SQL tabs for shuffles, data skew, spill-to-disk or excessive small files, and inspect Capacity Metrics for CU throttling.'],
      ['What does DP-700 test for Fabric Data Engineers?', 'DP-700 focuses on managing/securing Fabric analytics solutions, ingesting and transforming data (pipelines, PySpark, SQL, KQL), and monitoring/optimizing performance.']
    ],
    roles: ['Microsoft Fabric Data Engineer', 'DP-700 Certified Engineer', 'Azure + Fabric DE', 'Analytics Engineer', 'Data Platform Lead']
  },

  'Microsoft Fabric Data Factory': {
    useCases: [
      ['Unified Ingestion', 'Metadata-Driven Multi-Table Copy into OneLake', 'Drive Copy Activity inside a single Lookup + ForEach pipeline to pull operational SQL tables straight into Lakehouse Bronze folders.', 'Cuts repetitive pipeline setup across growing schemas.'],
      ['Hybrid Connectivity', 'On-Premises Databases via Data Gateway', 'Pull internal SQL Server and Oracle tables securely into Fabric OneLake using the On-Premises Data Gateway without manual file drops.', 'Automates nightly hybrid refreshes reliably.'],
      ['Low-Code Shaping', 'Dataflows Gen2 Reusable Prep Transformations', 'Build visual Power Query transforms for smaller business spreadsheets and SaaS feeds writing cleanly into Lakehouse/Warehouse destinations.', 'Empowers fast prep without writing boilerplate Spark code.'],
      ['Orchestrated DAGs', 'Chaining Copy, Notebooks & Email Alerts', 'Coordinate ingestion, run PySpark transformations conditionally, refresh semantic models and alert owners immediately on failure.', 'Provides end-to-end SLA visibility inside one workspace.']
    ],
    comparison: {
      title: 'Fabric Data Pipelines vs Dataflows Gen2',
      leftName: 'Fabric Data Pipelines',
      rightName: 'Dataflows Gen2',
      rows: [
        ['Primary strength', 'High-scale Copy Activity, loops, orchestration & triggers', 'Visual Power Query M-based data shaping & cleansing'],
        ['Best data volume', 'Large multi-GB/TB ingestion & metadata loops', 'Small-to-medium sources needing rapid visual prep'],
        ['Control flow', 'If, Switch, ForEach, Wait, Notebook, Web & alerts', 'Sequential query steps with output destinations'],
        ['Code extensibility', 'Calls PySpark notebooks, Stored Procs & REST APIs', 'Power Query editor + M language'],
        ['Typical combo', 'Pipeline orchestrates Dataflow Gen2 or Copy + Notebook', 'Writes cleaned staging tables to Lakehouse/Warehouse']
      ],
      verdict: 'Use Fabric Data Pipelines for orchestration, bulk movement and metadata-driven ingestion. Use Dataflows Gen2 when business-friendly visual cleansing fits smaller sources, and PySpark Notebooks for large-scale transforms.'
    },
    codeSnippet: {
      title: 'Dynamic Fabric Pipeline watermark SQL query expression',
      lang: 'json',
      code: `{
  "query": "@concat(
    'SELECT * FROM ', item().schema_name, '.', item().table_name,
    ' WHERE modified_on > ''', item().last_watermark, ''''
  )",
  "sinkTable": "@concat('bronze_', lower(item().table_name))",
  "runTag": "@concat(pipeline().RunId, '_', formatDateTime(utcNow(), 'yyyyMMddHHmm'))"
}`,
      note: 'Combine pipeline().RunId with UTC timestamps in audit logs so every copied slice traces cleanly back to its exact execution.'
    },
    schema: [['source_id', 'INT (PK)', 'Metadata table source key'], ['connection_name', 'STRING', 'Workspace cloud/gateway connection'], ['schema_name', 'STRING', 'Source schema name'], ['table_name', 'STRING', 'Target table to extract'], ['last_watermark', 'DATETIME2', 'Last verified extraction timestamp']],
    extraProjects: [
      { title: 'Dataflows Gen2 + Pipeline Hybrid Ingestion Hub', level: 'Intermediate', stack: 'Dataflows Gen2 · Fabric Pipeline · Lakehouse · Alerts', flow: 'Excel/SaaS → Dataflow Gen2 → Copy SQL → Notebook → Teams alert', challenge: 'Balancing Capacity Unit spend between Copy Activity and Dataflows Gen2.', outcome: 'Optimized hybrid hub routing big tables to Copy and messy sheets to Gen2.' },
      { title: 'Automated Gateway Monitoring & Retry Runbook', level: 'Production', stack: 'On-Prem Gateway · Retries · On-Failure Branch · Audit Table', flow: 'Source outage → Retry policy → Failure email → Safe replay', challenge: 'Recovering gracefully from intermittent network drops without partial loads.', outcome: 'Tested retry matrix and alert template capturing full error context.' }
    ],
    mistakes: [
      ['Using Dataflows Gen2 for multi-GB straight table copies', 'Use high-throughput Copy Activity inside Data Pipelines to save Capacity Units.'],
      ['Omitting On-Failure branches after Copy or Notebook tasks', 'Log errors and send Teams/Outlook alerts with RunId and failing table name.'],
      ['Forgetting to parameterize pipelines before Git promotion', 'Use pipeline parameters and metadata tables so Dev/Prod stay clean.'],
      ['Setting unlimited retries on permanent schema-mismatch errors', 'Use 2–3 short retries for transient glitches; fail fast on bad schemas.'],
      ['Storing credentials manually inside web activity headers', 'Use workspace Connections / Key Vault references for all auth secrets.'],
      ['Triggering uncoordinated overlapping pipeline schedules', 'Guard concurrent runs with watermark checks or sequential orchestration DAGs.']
    ],
    interviewQas: [
      ['When would you choose Copy Activity vs Dataflows Gen2?', 'Choose Copy Activity for fast bulk data movement and simple mappings at low CU cost. Choose Dataflows Gen2 when you need visual Power Query cleansing for small-to-medium sources.'],
      ['How do Fabric Pipelines connect to on-premises SQL servers?', 'Through the On-Premises Data Gateway (or Virtual Network Data Gateway) bound securely to a workspace Connection.'],
      ['How do you implement metadata-driven ingestion in Fabric Data Factory?', 'Store source table names, schemas and watermarks in a control table, read active rows via Lookup, iterate with ForEach and pass dynamic parameters into Copy Activity.'],
      ['What is the purpose of an Invoke Pipeline or Notebook activity?', 'It lets one master orchestration pipeline coordinate child pipelines and PySpark notebooks sequentially or in parallel with dependency conditions.'],
      ['How do you monitor Fabric Data Factory failures effectively?', 'Check the Monitoring hub, inspect activity input/output JSON, log metadata to an audit table and wire Outlook/Teams alert activities to On-Failure paths.'],
      ['How does Fabric Data Factory compare to ADF in Azure?', 'Both share core pipeline, activity and expression concepts, but Fabric Data Factory runs inside Fabric SaaS capacities with native OneLake/Lakehouse integration instead of standalone Azure billing.']
    ],
    roles: ['Fabric Data Engineer', 'Fabric Data Factory Developer', 'ETL / Integration Developer', 'BI & Data Engineer', 'Azure Data Engineer']
  },

  'Fabric Lakehouse': {
    useCases: [
      ['Medallion Storage', 'Single-Copy Bronze, Silver & Gold Lakehouse', 'Combine raw Files/ and managed Delta Tables/ inside one unified workspace item served to both Spark engineers and T-SQL analysts.', 'Eliminates split file-store and warehouse maintenance.'],
      ['BI Acceleration', 'Power BI Direct Lake Serving Layer', 'Deliver fast interactive dashboards straight from Delta tables on OneLake without slow scheduled Import refreshes.', 'Gives decision makers fresher data with lower memory overhead.'],
      ['Multi-Engine Joins', 'Spark Transforms + T-SQL Read Views', 'Run complex Python/PySpark transformations in notebooks while giving analysts clean T-SQL views over the SQL Analytics Endpoint.', 'Lets engineers and analysts share the exact same tables.'],
      ['External Integration', 'OneLake Shortcuts to Existing Cloud Lakes', 'Surface external ADLS Gen2 or S3 Delta datasets directly inside a Lakehouse folder with zero ETL copying.', 'Speeds cross-team onboarding while keeping one source of truth.']
    ],
    comparison: {
      title: 'Fabric Lakehouse vs Fabric Data Warehouse',
      leftName: 'Fabric Lakehouse',
      rightName: 'Fabric Data Warehouse',
      rows: [
        ['Primary persona', 'Data Engineers (PySpark, Notebooks, Files & Tables)', 'SQL Engineers / BI devs (full T-SQL DDL/DML)'],
        ['Raw file support', 'Supports unmanaged Files/ (CSV, JSON, Parquet, images)', 'Structured relational tables only (no Files/ zone)'],
        ['Write operations', 'Spark/PySpark/Notebooks + Pipelines + Dataflows', 'Full multi-table T-SQL transactions (INSERT/UPDATE/DELETE)'],
        ['Read access', 'Spark SQL + Read-only SQL Analytics Endpoint', 'Full read/write T-SQL engine'],
        ['Direct Lake BI', 'Supported natively over Delta tables', 'Supported natively over Delta tables']
      ],
      verdict: 'Pick a Lakehouse when handling raw files, Spark/PySpark ETL and unstructured/semi-structured data. Pick a Warehouse when your team relies strictly on T-SQL transactions, procedures and dimensional modeling.'
    },
    codeSnippet: {
      title: 'Delta maintenance: compacting files, V-Order & safe VACUUM',
      lang: 'sql',
      code: `-- Compact small files and apply V-Order for fast SQL Endpoint / Direct Lake reads
OPTIMIZE gold_customer_kpi VORDER;

-- Remove obsolete Parquet files older than 7 days (168 hours) safely
VACUUM gold_customer_kpi RETAIN 168 HOURS;

-- Inspect recent Delta transaction history for auditing & time travel
DESCRIBE HISTORY gold_customer_kpi LIMIT 10;`,
      note: 'Schedule OPTIMIZE + VACUUM routinely on active Lakehouse tables so read speed stays crisp and orphaned storage files do not pile up.'
    },
    schema: [['customer_id', 'STRING', 'Unique customer business key'], ['segment', 'STRING', 'Tier used for analytics grouping'], ['lifetime_value', 'DECIMAL(14,2)', 'Aggregated Gold KPI measure'], ['last_order_date', 'DATE', 'Recency metric for retention'], ['_updated_ts', 'TIMESTAMP', 'Delta commit audit timestamp']],
    extraProjects: [
      { title: 'Zero-Copy Shortcut + Lakehouse Medallion Lab', level: 'Intermediate', stack: 'Shortcuts · Lakehouse · PySpark · SQL Endpoint', flow: 'ADLS shortcut → Bronze ref → Silver Delta → SQL view', challenge: 'Resolving column-case sensitivity issues between Spark and SQL Endpoint.', outcome: 'Working medallion Lakehouse serving Direct Lake dashboards with zero copies.' },
      { title: 'Lakehouse Table Maintenance & Small-File Optimizer', level: 'Production', stack: 'OPTIMIZE · V-Order · VACUUM · Spark UI', flow: 'Fragmented table → Benchmark scan → OPTIMIZE/VACUUM → Verify speedup', challenge: 'Tuning retention periods without breaking active Time Travel readers.', outcome: 'Reusable maintenance notebook cutting file count and read latency.' }
    ],
    mistakes: [
      ['Attempting INSERT/UPDATE/DELETE directly on the Lakehouse SQL Endpoint', 'Remember the Lakehouse SQL Endpoint is read-only — modify data via Spark or pipelines.'],
      ['Using mixed-case or space-filled column names in Delta tables', 'Stick to clean snake_case so Spark, T-SQL and Direct Lake behave consistently.'],
      ['Forgetting periodic OPTIMIZE/VORDER after frequent append jobs', 'Automate weekly or daily compaction jobs for high-churn Delta tables.'],
      ['Running VACUUM with 0-hour retention while jobs are writing', 'Keep default 7-day (168h) retention to protect running readers and Time Travel.'],
      ['Saving CSVs permanently in Silver/Gold layers', 'Convert Silver and Gold strictly to Delta Lake for ACID safety and compression.'],
      ['Exposing internal staging tables inside business SQL views', 'Organize schemas cleanly and publish curated Gold tables/views only.']
    ],
    interviewQas: [
      ['What are the 3 main components created with a Fabric Lakehouse?', 'A Lakehouse storage layer (Files/ and Tables/), a read-only SQL Analytics Endpoint for T-SQL querying, and a default semantic model for Power BI reporting.'],
      ['Can you run UPDATE or DELETE directly in the SQL Analytics Endpoint?', 'No. The Lakehouse SQL Analytics Endpoint is read-only; updates and merges happen through Spark notebooks, pipelines, Dataflows Gen2 or shortcuts to a Warehouse.'],
      ['What is the benefit of Direct Lake mode over Import mode?', 'Direct Lake loads Delta-Parquet columns straight from OneLake into memory on demand — giving near-Import speed without copying/duplicating data on a scheduled refresh.'],
      ['When would a team use both a Lakehouse and a Warehouse together?', 'Land and transform data using PySpark in the Lakehouse, then use cross-database T-SQL queries inside a Warehouse to model governed Gold star schemas with full DML support.'],
      ['Why does column naming consistency matter in Lakehouses?', 'Delta/Spark can be case-sensitive while T-SQL engines are often case-insensitive; lowercase snake_case avoids ambiguous column collisions across engines.'],
      ['How does Delta Time Travel help in a Lakehouse?', 'Transaction logs preserve historical snapshots so engineers can audit prior runs, compare diffs or roll back accidental bad writes cleanly.']
    ],
    roles: ['Fabric Lakehouse Engineer', 'Microsoft Fabric DE', 'Delta Lake Engineer', 'Analytics Engineer', 'Data Platform Engineer']
  },

  'Fabric Data Warehouse': {
    useCases: [
      ['Enterprise Star Schema', 'Governed Financial & Sales Dimensional Warehouse', 'Model conformed dimensions, SCD Type 2 history and additive fact tables using familiar full T-SQL DDL, DML and stored procedures.', 'Delivers consistent KPIs for finance, sales and executive teams.'],
      ['Cross-DB Analytics', 'Joining Warehouse + Lakehouse in One T-SQL Query', 'Combine curated Warehouse tables directly with Silver Lakehouse tables using 3-part naming with zero ETL data movement.', 'Bridges SQL analysts and Spark data engineers seamlessly.'],
      ['Security & Compliance', 'Row-Level, Column-Level & Masking Controls', 'Enforce regional RLS policies, restrict PII columns with CLS and mask sensitive emails/phones directly inside the warehouse engine.', 'Ensures analysts see only authorized rows without cloning marts.'],
      ['SQL Migration', 'Modernizing SQL Server / Synapse DW to SaaS', 'Lift proven T-SQL stored procedures, views and ETL patterns into elastic Fabric compute backed by open Delta-Parquet storage.', 'Lowers server administration overhead significantly.']
    ],
    comparison: {
      title: 'Fabric Data Warehouse vs Synapse Dedicated SQL Pool',
      leftName: 'Fabric Data Warehouse',
      rightName: 'Synapse Dedicated SQL Pool',
      rows: [
        ['Compute management', 'Fully serverless elastic SaaS (no pause/resume DWU)', 'Provisioned DWUs requiring manual scaling/pausing'],
        ['Storage format', 'Open Delta-Parquet in OneLake (interoperable)', 'Proprietary managed MPP storage inside Synapse'],
        ['Distribution keys', 'Automatic behind the scenes (no HASH tuning)', 'Manual HASH, ROUND_ROBIN & REPLICATE design'],
        ['Cross-engine access', 'Direct Lake BI & Spark can read tables natively', 'Requires copy/export for external engines'],
        ['Multi-table ACID', 'Full multi-table T-SQL transactions', 'Full T-SQL transactions']
      ],
      verdict: 'Fabric Data Warehouse modernizes Synapse Dedicated SQL by removing manual distribution tuning, idle DWU management and proprietary storage lock-in — keeping familiar T-SQL power over open OneLake Delta files.'
    },
    codeSnippet: {
      title: 'High-speed COPY INTO load + SCD Type 2 merge in T-SQL',
      lang: 'sql',
      code: `-- 1. Bulk load staged Parquet cleanly into a Warehouse staging table
COPY INTO stg.dim_customer
FROM 'https://<account>.dfs.core.windows.net/silver/customers/*.parquet'
WITH (FILE_TYPE = 'PARQUET');

-- 2. Expire changed active dimension rows (SCD Type 2 step 1)
UPDATE d
SET d.end_date = CAST(GETUTCDATE() AS DATE),
    d.is_current = 0
FROM dw.dim_customer d
JOIN stg.dim_customer s ON d.customer_id = s.customer_id
WHERE d.is_current = 1
  AND (d.city <> s.city OR d.tier <> s.tier);

-- 3. Insert new current versions (SCD Type 2 step 2)
INSERT INTO dw.dim_customer (customer_id, city, tier, start_date, end_date, is_current)
SELECT s.customer_id, s.city, s.tier, CAST(GETUTCDATE() AS DATE), '9999-12-31', 1
FROM stg.dim_customer s
LEFT JOIN dw.dim_customer d ON s.customer_id = d.customer_id AND d.is_current = 1
WHERE d.customer_id IS NULL;`,
      note: 'Using an explicit expire + insert pattern inside a transaction guarantees clean SCD Type 2 history with zero overlapping active date ranges.'
    },
    schema: [['customer_sk', 'BIGINT', 'Surrogate key for fact joins'], ['customer_id', 'VARCHAR(50)', 'Durable business key'], ['city', 'VARCHAR(80)', 'Tracked Type 2 attribute'], ['start_date', 'DATE', 'Effective start date'], ['is_current', 'BIT', '1 for active row, 0 for historical']],
    extraProjects: [
      { title: 'Cross-Database Lakehouse-to-Warehouse Reporting Layer', level: 'Intermediate', stack: '3-Part Naming · T-SQL Views · Warehouse · Direct Lake', flow: 'Silver Lakehouse → Cross-DB SQL → Gold Star Schema → BI', challenge: 'Designing conformed dimensions across two separate Fabric items cleanly.', outcome: 'Zero-copy analytical layer reconciling fact totals back to Silver.' },
      { title: 'Warehouse Security Lab: RLS, CLS & Dynamic Masking', level: 'Production', stack: 'RLS · CLS · Dynamic Data Masking · Workspace Roles', flow: 'Raw PII columns → Masking rules → Regional RLS → Role test', challenge: 'Ensuring restricted users cannot infer masked fields via filters.', outcome: 'Auditable security script verified across 3 simulated user personas.' }
    ],
    mistakes: [
      ['Using SELECT * in production BI views instead of named columns', 'Explicit column lists protect dashboards from breaking during schema changes.'],
      ['Skipping SCD Type 2 effective dates when tracking changing attributes', 'Overwrite-only dims corrupt historical regional or tier attribution in old facts.'],
      ['Running row-by-row RBAR loops instead of set-based COPY INTO', 'Use bulk COPY INTO or CTAS statements for fast parallel Warehouse loading.'],
      ['Exposing base staging tables directly to business Viewer roles', 'Organize schemas (stg/dw/mart) and grant read access strictly to mart views.'],
      ['Forgetting UTC standardization on audit timestamps', 'Store UTC consistently and convert to local time zones only at presentation time.'],
      ['Ignoring query execution insights for slow joins and scans', 'Review Query Insights views regularly to optimize joins and data types.']
    ],
    interviewQas: [
      ['How do you load large Parquet datasets quickly into Fabric Warehouse?', 'Use COPY INTO for high-throughput parallel ingestion directly from ADLS Gen2 / Blob, or CTAS/INSERT…SELECT from Lakehouse tables via cross-database querying.'],
      ['How does Fabric Warehouse support Lakehouse interoperability?', 'Because Warehouse stores tables in open Delta-Parquet on OneLake, Spark notebooks and Power BI Direct Lake can read Warehouse data directly — and Warehouse SQL can join Lakehouse tables via 3-part names.'],
      ['What is the difference between Dynamic Data Masking and CLS?', 'DDM hides sensitive values visually (e.g., `xxx@xxx.com`) for non-privileged users while keeping column access. CLS completely blocks access to specific columns unless authorized.'],
      ['Why do you still use star schemas inside modern cloud warehouses?', 'Star schemas clarify grain, prevent fan-out double counting, simplify SQL queries and keep Direct Lake semantic models fast and understandable.'],
      ['Does Fabric Warehouse require HASH or REPLICATE distribution keys?', 'No. Fabric manages storage layout and distributed query execution automatically without manual MPP distribution tuning.'],
      ['How do you handle historical attribute changes in dimensions?', 'Use SCD Type 2: close the previous active row by updating end_date/is_current = 0, then insert a new row with the updated attribute and a new surrogate key.']
    ],
    roles: ['Fabric SQL / Warehouse Engineer', 'T-SQL Data Engineer', 'Analytics Engineer', 'BI Architect', 'Microsoft Fabric DE']
  },

  'OneLake': {
    useCases: [
      ['Eliminating Copies', 'One Logical Lake Across Entire Enterprise', 'Store every team’s Delta tables once inside a tenant-wide OneLake namespace so engineering, SQL and BI share identical numbers.', 'Stops data drift and duplicate cloud storage bills.'],
      ['Multi-Cloud Shortcuts', 'Instant Access to ADLS Gen2, S3 & GCS', 'Link external cloud buckets directly into Fabric Lakehouses without writing brittle transfer pipelines.', 'Unifies hybrid data estates in minutes instead of weeks.'],
      ['Governance & Security', 'Centralized Data Access Roles & Labeling', 'Apply Purview sensitivity labels, domain groupings and granular OneLake folder security from a single governance layer.', 'Protects sensitive domains across all downstream consumers.'],
      ['Desktop Workflows', 'Local File Access via OneLake File Explorer', 'Let authorized engineers browse, inspect and organize OneLake items cleanly right from Windows File Explorer.', 'Simplifies everyday diagnostics and asset verification.']
    ],
    comparison: {
      title: 'OneLake Shortcuts vs Copying Data (ETL)',
      leftName: 'OneLake Shortcuts (Zero-Copy)',
      rightName: 'Copying Data via Pipelines',
      rows: [
        ['Storage cost', 'Single authoritative copy — zero duplicate storage', 'Extra storage paid in both source and destination'],
        ['Data freshness', 'Immediate live access to source Delta/Parquet', 'Lags behind last completed pipeline schedule'],
        ['Compute / network', 'Reads cross-cloud egress on query execution', 'One-time transfer cost; fast local reads afterward'],
        ['Schema control', 'Reflects upstream source changes immediately', 'Allows validation, cleaning & quarantine during load'],
        ['Best use case', 'Curated external lakes & cross-workspace sharing', 'Messy raw sources, heavy transforms & regional egress limits']
      ],
      verdict: 'Use shortcuts whenever authoritative external or cross-workspace data is already clean Delta/Parquet. Copy data when you need transformation, validation, historical snapshotting or lower cross-cloud egress.'
    },
    codeSnippet: {
      title: 'OneLake ABFSS path convention inside Spark & Python',
      lang: 'text',
      code: `# Canonical OneLake path format (accessible from Fabric & external Spark tools)
abfss://<workspace_name>@onelake.dfs.fabric.microsoft.com/<item_name>.Lakehouse/Files/raw/
abfss://<workspace_name>@onelake.dfs.fabric.microsoft.com/<item_name>.Lakehouse/Tables/silver_orders

# Same format works using Workspace GUID & Item GUID for rename-safe automation:
abfss://<workspace-guid>@onelake.dfs.fabric.microsoft.com/<item-guid>/Tables/gold_kpis`,
      note: 'Prefer GUID-based ABFSS paths in automated scripts if workspaces or items may be renamed across environments.'
    },
    schema: [['domain', 'STRING', 'Top-level business governance domain'], ['workspace_id', 'GUID', 'Rename-safe workspace identifier'], ['shortcut_name', 'STRING', 'Logical folder/table mount point'], ['source_type', 'STRING', 'Internal OneLake, ADLS Gen2, S3 or GCS'], ['sensitivity_label', 'STRING', 'Purview classification tag']],
    extraProjects: [
      { title: 'Multi-Cloud Shortcut Hub (ADLS + S3 + Internal)', level: 'Intermediate', stack: 'OneLake · Shortcuts · Spark SQL · Governance', flow: 'ADLS + S3 buckets → OneLake shortcuts → Unified Spark join', challenge: 'Comparing query latency and egress cost tradeoffs on cross-cloud reads.', outcome: 'Shortcut architecture diagram with latency benchmark and caching notes.' },
      { title: 'OneLake Security & Disaster Recovery Plan', level: 'Production', stack: 'OneLake Roles · Soft Delete · Lineage · Audit', flow: 'Folder ACLs → Role tests → Delete recovery drill → Audit log', challenge: 'Balancing wide discovery with strict PII folder protection.', outcome: 'Verified access matrix plus tested accidental-delete recovery steps.' }
    ],
    mistakes: [
      ['Creating duplicate copies of Silver tables in every team workspace', 'Reference shared Silver/Gold tables via internal OneLake shortcuts instead.'],
      ['Using shortcuts blindly across high-latency cross-region S3 buckets', 'Benchmark egress charges and cache/copy hot analytical tables locally when needed.'],
      ['Skipping sensitivity labels on newly created Lakehouses', 'Apply Purview classifications at the domain/item level early to protect PII.'],
      ['Hardcoding mutable display names instead of GUIDs in scripts', 'Use GUID paths or relative lakehouse references so renames never break jobs.'],
      ['Pointing shortcuts to uncleaned raw CSV swamps expecting BI speed', 'Land raw externally, curate once into Delta-Parquet and shortcut the curated layer.'],
      ['Leaving overly broad workspace Contributor permissions enabled', 'Use OneLake data-access roles / Viewer permissions for read-only consumers.']
    ],
    interviewQas: [
      ['What is OneLake compared to?', 'OneLake is often described as the “OneDrive for data” — a single, unified, tenant-wide logical data lake built on top of ADLS Gen2 powering every Fabric workload.'],
      ['When should you NOT use a OneLake shortcut?', 'Avoid shortcuts when upstream data needs cleansing/quarantine, historical snapshotting, format conversion from messy CSVs, or triggers heavy cross-cloud egress fees on repeated queries.'],
      ['Can external Azure Databricks or Synapse Spark read OneLake?', 'Yes. OneLake exposes standard ADLS Gen2-compatible `abfss://` endpoints so authorized external engines can read and write open Delta-Parquet tables directly.'],
      ['What happens if you delete a shortcut in OneLake?', 'Deleting a shortcut only removes the logical pointer inside Fabric — the underlying target files in ADLS Gen2, S3 or another Lakehouse remain completely untouched.'],
      ['How do OneLake security roles improve governance?', 'They let owners grant fine-grained read access to specific tables or folders inside a Lakehouse without elevating users to broad workspace Edit/Contributor roles.'],
      ['What format is recommended behind OneLake shortcuts?', 'Open Delta-Parquet is ideal because Spark, SQL Analytics Endpoints and Power BI Direct Lake can all consume it immediately with high performance.']
    ],
    roles: ['Fabric Data Architect', 'OneLake Governance Engineer', 'Microsoft Fabric DE', 'Cloud Data Engineer', 'Platform Engineer']
  },

  'Fabric Data Pipelines': {
    useCases: [
      ['Orchestrated DAGs', 'Multi-Stage Medallion Pipeline Execution', 'Chain ingestion, PySpark notebooks, data quality gates and Warehouse refreshes with clear success/failure dependencies.', 'Eliminates manual sequencing and fragile cron timing assumptions.'],
      ['Metadata Loops', 'Config-Driven Table Ingestion Frameworks', 'Read active table definitions from a Warehouse control table and process dozens of sources in one dynamic ForEach loop.', 'Scales new table onboarding to a single metadata INSERT.'],
      ['Quality Gates', 'Automated Row-Count & Freshness Checks', 'Compare source vs target row counts inside conditional If branches before promoting Gold data or triggering BI refreshes.', 'Stops corrupt or partial loads from reaching executive dashboards.'],
      ['Resilient Operations', 'Failure Notifications & Safe Replay Runbooks', 'Route On-Failure paths straight to Teams/Outlook alerts with exact RunId and table context so on-call engineers replay safely.', 'Shrinks incident triage and recovery time drastically.']
    ],
    comparison: {
      title: 'Fabric Pipelines vs Notebook-Only Orchestration',
      leftName: 'Fabric Data Pipelines',
      rightName: 'Notebook-Only (`runMultiple`)',
      rows: [
        ['Best strength', 'Visual DAGs, Copy, Gateway, alerts & non-Spark tasks', 'Pure PySpark multi-notebook DAGs in Python code'],
        ['Monitoring UI', 'Rich activity-level status, retries & Gantt history', 'Notebook logs & custom Python exception handling'],
        ['Connector reach', 'SQL, REST APIs, SharePoint, Warehouse & Outlook/Teams', 'Best inside Spark/Delta/Python libraries'],
        ['Git readability', 'JSON activity definitions & parameters', 'Clean Python DAG dictionaries & unit tests'],
        ['Ideal pattern', 'Master pipeline calls modular child notebooks', 'Child notebooks execute internal parallel Spark steps']
      ],
      verdict: 'Use Fabric Pipelines as your outer orchestrator for connectivity, schedules, alerts and cross-item dependencies — and `mssparkutils.notebook.runMultiple()` inside Spark when orchestrating tight parallel notebooks.'
    },
    codeSnippet: {
      title: 'Validating row counts with a dynamic If Condition expression',
      lang: 'json',
      code: `{
  "expression": "@equals(
    activity('GetSourceCount').output.firstRow.cnt,
    activity('GetLakehouseCount').output.firstRow.cnt
  )",
  "ifTrueActivities": ["Promote_Gold_View", "Log_Success_Audit"],
  "ifFalseActivities": ["Log_Mismatch_Alert", "Send_Teams_Notification"]
}`,
      note: 'Adding automated row-count reconciliation gates before publishing Gold prevents silent data-loss bugs from slipping past happy-path green runs.'
    },
    schema: [['dag_step', 'STRING', 'Pipeline activity or child notebook name'], ['depends_on', 'STRING', 'Upstream activity status requirement'], ['retry_count', 'INT', 'Transient retry policy count'], ['check_metric', 'STRING', 'Row count, freshness or null threshold'], ['alert_channel', 'STRING', 'Outlook/Teams failure destination']],
    extraProjects: [
      { title: 'Self-Healing Pipeline DAG with Reconciliation Gate', level: 'Intermediate', stack: 'If Condition · Lookup · Notebook · Audit Table', flow: 'Copy → Row-count compare → Pass: Gold / Fail: Alert', challenge: 'Designing clear On-Completion vs On-Failure logging branches.', outcome: 'Idempotent DAG verified by intentionally injecting a mismatched test batch.' },
      { title: 'Parallel Child-Pipeline Orchestrator Framework', level: 'Production', stack: 'Invoke Pipeline · Parameters · ForEach · Alerting', flow: 'Master config → Parallel domain DAGs → Aggregate status', challenge: 'Preventing one failed child domain from aborting unrelated healthy domains.', outcome: 'Modular orchestration template with per-domain SLA tracking.' }
    ],
    mistakes: [
      ['Using Wait activities instead of true dependency arrows', 'Wire activity dependencies explicitly (Succeeded/Failed/Completed) instead of guessing sleep times.'],
      ['Letting pipelines finish green when 0 unexpected rows landed', 'Add minimum-row or source-vs-sink reconciliation checks after key loads.'],
      ['Hardcoding environment IDs inside Invoke Pipeline activities', 'Parameterize workspace/item IDs for clean Git and Deployment Pipeline promotion.'],
      ['Swallowing errors inside On-Failure without notifying anyone', 'Always pair failure branches with durable logging and alert messages.'],
      ['Packing 30 unrelated activities into one unreadable canvas', 'Split domains into small, reusable child pipelines called by a master DAG.'],
      ['Running unguarded parallel loops against small source databases', 'Set intentional batchCount limits to protect operational systems.']
    ],
    interviewQas: [
      ['Explain the 4 activity dependency conditions in Fabric Pipelines.', 'Succeeded (runs on pass), Failed (runs on error), Skipped (runs when upstream skipped) and Completed (runs regardless of pass or fail — useful for cleanup/logging).'],
      ['How do you handle partial failures inside a ForEach loop?', 'Log each table’s status independently inside the loop, avoid halting unaffected tables unnecessarily, and raise a final summary failure or alert listing every table that failed.'],
      ['What is the difference between Fail activity and alerting on mismatch?', 'Sending an alert notifies humans, while the Fail activity intentionally marks the pipeline run Failed in Monitoring Hub so SLAs and automated monitors catch it properly.'],
      ['How do you avoid hardcoding values across Dev, Test and Prod?', 'Use pipeline parameters, variable libraries/metadata lookup tables and Deployment Pipeline rules bound to each workspace environment.'],
      ['Why place reconciliation inside the pipeline DAG itself?', 'Catching row-count or null-rate drops immediately blocks bad data from updating Gold tables or refreshing stakeholder dashboards.'],
      ['When should you use `notebook.runMultiple()` instead of a Pipeline ForEach?', 'When orchestrating multiple tightly coupled PySpark notebooks sharing the same Spark session pool for lower startup latency.']
    ],
    roles: ['Fabric Pipeline Engineer', 'Microsoft Fabric DE', 'Orchestration / ETL Developer', 'Azure Data Engineer', 'Analytics Engineer']
  },

  'Real-Time Intelligence': {
    useCases: [
      ['IoT & Manufacturing', 'Live Equipment Anomaly Detection', 'Ingest machine temperature and vibration streams through Eventstream into Eventhouse KQL databases for second-level alerting.', 'Catches overheating or sensor failures before costly downtime hits.'],
      ['FinTech & Payments', 'Real-Time Transaction Monitoring', 'Track payment events in tumbling 1-minute KQL windows to surface abnormal spike or decline ratios instantly.', 'Reduces fraud exposure compared to next-day batch reports.'],
      ['IT & Cloud Ops', 'Application Telemetry & Log Analytics', 'Query millions of web/API log lines sub-second using KQL filtering, summarize and time-binning inside live dashboards.', 'Cuts root-cause debugging time during production incidents.'],
      ['Retail & Logistics', 'Live Delivery & Inventory Visibility', 'Route parcel scan streams simultaneously to Eventhouse for live tracking and to Lakehouse Delta tables for long-term history.', 'Powers both real-time dispatch alerts and historical SLA analysis.']
    ],
    comparison: {
      title: 'Eventhouse (KQL) vs Fabric Lakehouse (Batch Delta)',
      leftName: 'Eventhouse (KQL Database)',
      rightName: 'Fabric Lakehouse (Delta)',
      rows: [
        ['Latency', 'Sub-second to seconds ingestion & live queries', 'Seconds to hours (micro-batch/batch focused)'],
        ['Query language', 'KQL (Kusto Query Language) for logs/time-series', 'PySpark, Spark SQL & T-SQL'],
        ['Best data shape', 'Append-only telemetry, logs, clickstreams & events', 'Mutable business entities, SCD & star schemas'],
        ['Indexing', 'Automatic inverted text & time-series indexing', 'Columnar Parquet stats, V-Order & partitions'],
        ['Ideal pattern', 'Hot real-time tier + alerts (hours to months)', 'Warm/cold historical medallion layer (months to years)']
      ],
      verdict: 'Use Eventhouse + KQL for high-velocity streams, live dashboards and anomaly alerts. Route curated summaries or raw history to OneLake Delta Lakehouse for long-term analytical joins.'
    },
    codeSnippet: {
      title: 'KQL tumbling-window telemetry anomaly detection query',
      lang: 'kql',
      code: `SensorTelemetry
| where ingestion_time() > ago(2h)
| summarize
    event_count = count(),
    avg_temp    = round(avg(temperature_c), 2),
    max_temp    = max(temperature_c)
  by device_id, bin(event_ts, 5m)
| where max_temp > 85.0 or event_count < 3
| order by event_ts desc`,
      note: 'Always filter early on time (`ago(...)`) and apply `bin()` aggregation in KQL to keep live dashboards fast and lightweight.'
    },
    schema: [['event_id', 'STRING', 'Unique event deduplication ID'], ['device_id', 'STRING', 'Source sensor or service identifier'], ['event_ts', 'DATETIME', 'Producer event timestamp (UTC)'], ['temperature_c', 'REAL', 'Numeric telemetry measurement'], ['severity', 'STRING', 'INFO, WARN or CRITICAL flag']],
    extraProjects: [
      { title: 'Live Clickstream Analytics & Real-Time Dashboard', level: 'Intermediate', stack: 'Eventstream · Eventhouse · KQL · Real-Time Dashboard', flow: 'Click events → Eventstream → KQL DB → Live 1-min dashboard', challenge: 'Handling bursty traffic and out-of-order client timestamps cleanly.', outcome: 'Interactive sub-second funnel dashboard refreshing automatically.' },
      { title: 'Automated Threshold Alerting with Data Activator', level: 'Production', stack: 'Eventstream · KQL · Activator · OneLake Mirror', flow: 'Telemetry → Filter anomaly → Activator alert → Lakehouse archive', challenge: 'Suppressing alert storms using cooldown windows and grouping.', outcome: 'Dual hot/cold streaming architecture delivering real-time alerts + Delta archive.' }
    ],
    mistakes: [
      ['Running unbounded KQL scans without a `where time > ago(...)` filter', 'Filter early by timestamp to keep queries fast and protect CU capacity.'],
      ['Using event arrival time blindly when devices send delayed batches', 'Distinguish event time vs ingestion time and handle late windows intentionally.'],
      ['Sending every single noisy alert without deduplication cooldowns', 'Configure trigger suppression windows in Data Activator to avoid alert fatigue.'],
      ['Skipping retention policies on high-volume raw telemetry tables', 'Define explicit hot cache vs total retention windows to manage storage cost.'],
      ['Trying to do heavy relational MERGE updates inside Eventhouse', 'Keep Eventhouse append-optimized; push updates/SCDs into Lakehouse Delta.'],
      ['Ignoring malformed JSON schemas in Eventstream transforms', 'Validate types and route bad payloads cleanly before downstream sinks.']
    ],
    interviewQas: [
      ['What is Fabric Eventstream used for?', 'Eventstream provides a no-code/low-code hub to capture, transform (filter, aggregate, manage fields) and route live events to Eventhouse, Lakehouse or Data Activator.'],
      ['What makes KQL great for real-time analytics?', 'KQL uses clean pipe-based syntax (`| where | summarize | order by`) backed by automatic indexing optimized for time-series telemetry and high-volume log searches.'],
      ['Explain event time vs processing (ingestion) time.', 'Event time is when an event actually happened on the device/app; ingestion time is when Fabric received it. Network delays can cause them to differ significantly.'],
      ['When should you route Eventstream data to both Eventhouse and Lakehouse?', 'Send to Eventhouse for sub-second live queries/alerts and mirror to Lakehouse Delta for long-term historical joins with enterprise business dimensions.'],
      ['What is Data Activator in Fabric Real-Time Intelligence?', 'Data Activator monitors real-time data streams continuously and triggers automated actions (Teams messages, emails, Power Automate flows) when defined conditions fire.'],
      ['How do hot cache and retention policies work in Eventhouse?', 'Hot cache keeps recent data on fast SSDs for rapid queries; total retention controls how long data remains stored before automatic deletion.']
    ],
    roles: ['Fabric Real-Time Engineer', 'Streaming Data Engineer', 'Microsoft Fabric DE', 'IoT Data Engineer', 'KQL / Telemetry Engineer']
  },

  'DP-700 Certification Preparation': {
    useCases: [
      ['Career Validation', 'Proving Hands-On Microsoft Fabric Skills', 'Align practical experience across ingestion, PySpark, T-SQL, KQL, security and optimization to Microsoft’s published DP-700 study guide.', 'Turns project knowledge into verifiable role-aligned readiness.'],
      ['Skill Gap Audit', 'Focused Revision Across All 3 Exam Domains', 'Identify weak areas between Lakehouse PySpark, Warehouse T-SQL, Eventhouse KQL and Git/monitoring before booking the exam.', 'Replaces scattered reading with a structured domain checklist.'],
      ['Interview Alignment', 'Scenario-Based Architecture Readiness', 'Practice explaining OneLake shortcuts, V-Order, CI/CD promotion and troubleshooting under realistic business constraints.', 'Strengthens both exam choices and technical interviews.'],
      ['Team Upskilling', 'Standardizing Enterprise Fabric Practices', 'Bring Azure DEs and BI developers onto one consistent vocabulary for workspaces, security, Delta tuning and monitoring.', 'Reduces costly design mistakes during real Fabric rollouts.']
    ],
    comparison: {
      title: 'DP-700 Domain Weighting & Preparation Strategy',
      leftName: 'What DP-700 Tests Heavily',
      rightName: 'How to Practice Hands-On',
      rows: [
        ['Implement & manage analytics', 'Set up Git integration, Deployment Pipelines, workspace roles & OneLake security'],
        ['Ingest & transform data', 'Build Pipelines, shortcuts, Dataflows Gen2, PySpark MERGE, T-SQL & KQL streams'],
        ['Monitor & optimize solutions', 'Diagnose Spark UI skew, apply OPTIMIZE/VORDER/VACUUM & monitor Capacity Metrics'],
        ['Security & governance', 'Configure RLS, CLS, Dynamic Data Masking, sensitivity labels & Private access'],
        ['Exam readiness', 'Map scenario keywords directly to the right Fabric item & tradeoff']
      ],
      verdict: 'Always check the official Microsoft Learn DP-700 study guide for the latest domain percentages — hands-on builds in Pipelines, Lakehouse, Warehouse and Eventhouse beat passive video watching every time.'
    },
    codeSnippet: {
      title: 'Multi-engine DP-700 quick reference: PySpark · T-SQL · KQL',
      lang: 'python',
      code: `# 1. PySpark (Lakehouse transform + V-Order)
df = spark.table("bronze_orders").dropDuplicates(["order_id"])
df.write.format("delta").mode("overwrite").saveAsTable("silver_orders")
spark.sql("OPTIMIZE silver_orders VORDER")

# 2. T-SQL (Warehouse security / masking snippet)
# ALTER TABLE dw.customer ALTER COLUMN email ADD MASKED WITH (FUNCTION = 'email()');

# 3. KQL (Real-Time Intelligence window query)
# Events | where event_ts > ago(1h) | summarize cnt=count() by bin(event_ts, 5m)`,
      note: 'DP-700 switches fluently between PySpark, T-SQL and KQL — practice writing and reading core snippets in all three languages.'
    },
    schema: [['domain', 'STRING', 'DP-700 official exam skill domain'], ['objective', 'STRING', 'Specific task inside Microsoft Learn guide'], ['fabric_item', 'STRING', 'Lakehouse, Warehouse, Pipeline or Eventhouse'], ['lab_status', 'STRING', 'Not started, Practiced or Verified'], ['confidence', 'INT (1–5)', 'Self-assessed readiness score']],
    extraProjects: [
      { title: 'DP-700 Timed Scenario Architecture Review Lab', level: 'Intermediate', stack: 'Study Guide · Shortcuts · RLS/CLS · Git', flow: 'Read scenario → Pick Fabric item → Justify security → Verify cost', challenge: 'Spotting subtle exam distractors (e.g., Lakehouse SQL read-only vs Warehouse DML).', outcome: 'Written tradeoff sheet mapping 15 real enterprise scenarios.' },
      { title: 'Full 3-Domain DP-700 Capstone Practice Build', level: 'Production', stack: 'Pipeline · Lakehouse · Warehouse · Eventstream · KQL', flow: 'Batch + stream ingest → Transform → Secure → Monitor & tune', challenge: 'Connecting all three Fabric engineering languages inside one project.', outcome: 'Portfolio-ready reference repo aligned cleanly with official objectives.' }
    ],
    mistakes: [
      ['Memorizing old DP-203 Synapse questions without learning Fabric differences', 'Study Fabric-specific items (OneLake, V-Order, Direct Lake, Eventhouse, Deployment Pipelines).'],
      ['Skipping KQL and Real-Time Intelligence during revision', 'Spend dedicated lab time on Eventstream, Eventhouse and basic KQL pipes.'],
      ['Confusing Lakehouse SQL Endpoint capabilities with Warehouse DML', 'Remember: SQL Endpoint is read-only; Warehouse supports full T-SQL writes.'],
      ['Ignoring Git integration and lifecycle deployment questions', 'Practice connecting a workspace to Git and promoting items Dev → Test → Prod.'],
      ['Only watching tutorials without hands-on workspace troubleshooting', 'Break pipelines intentionally and inspect Monitoring Hub + Spark UI logs.'],
      ['Relying on outdated third-party blogs for exam domain weights', 'Always verify current skills measured on Microsoft Learn before booking.']
    ],
    interviewQas: [
      ['Which Microsoft role does DP-700 certify?', 'DP-700 is the Microsoft Certified: Fabric Data Engineer Associate certification covering end-to-end data engineering inside Microsoft Fabric.'],
      ['What languages should I be comfortable reading for DP-700?', 'PySpark (for notebooks and Lakehouse), T-SQL (for Warehouse and SQL Endpoint) and KQL (for Real-Time Intelligence / Eventhouse).'],
      ['How does DP-700 differ from DP-600?', 'DP-600 focuses on Analytics Engineers (semantic models, Power BI, DAX, modeling). DP-700 focuses on Data Engineers (ingestion, transformation, pipelines, streaming, security and optimization).'],
      ['What is the role of shortcuts in DP-700 exam scenarios?', 'Shortcuts appear frequently whenever a scenario requires zero-copy access to external ADLS Gen2/S3/GCS data or sharing tables across workspaces without duplication.'],
      ['Which tools handle monitoring and optimization in DP-700?', 'Monitoring Hub, Spark UI, Query Insights (Warehouse), Delta OPTIMIZE/VORDER/VACUUM and the Fabric Capacity Metrics app.'],
      ['How should I confirm the latest DP-700 exam updates?', 'Check the official DP-700 Study Guide page on Microsoft Learn for the newest objective weights, change logs and sandbox practice links.']
    ],
    roles: ['DP-700 Certified Data Engineer', 'Microsoft Fabric DE', 'Azure Data Engineer', 'Lakehouse Engineer', 'Analytics Engineer']
  }
};
