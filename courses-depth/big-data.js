export const bigDataDepth = {
  'Apache Spark': {
    useCases: [
      ['Large-Scale ETL', 'Distributed Multi-TB Batch Processing', 'Process hundreds of millions of transactional records across parallel executor nodes with fault-tolerant DAG execution.', 'Replaces slow single-node jobs that run out of memory or miss SLAs.'],
      ['Join Optimization', 'Enriching Clickstreams with Reference Dimensions', 'Combine massive event logs with lookup catalogs efficiently using broadcast joins, bucketing and Adaptive Query Execution (AQE).', 'Cuts expensive cluster network shuffles dramatically.'],
      ['Analytics Serving', 'Spark SQL Reporting & Aggregations', 'Run complex window rankings, rolling totals and cohort aggregations directly over columnar Parquet and Delta Lake storage.', 'Shares one engine between data engineers and SQL analysts.'],
      ['Streaming Pipelines', 'Structured Streaming Micro-Batches', 'Ingest continuous logs and IoT payloads reliably using event-time watermarks and checkpointed state.', 'Unifies batch and streaming code under one DataFrame API.']
    ],
    comparison: {
      title: 'Apache Spark vs Traditional Single-Node Processing (Pandas / SQL Server)',
      leftName: 'Apache Spark (Distributed)',
      rightName: 'Single-Node (Pandas / Local SQL)',
      rows: [
        ['Scale limit', 'Scales horizontally across many worker nodes', 'Bounded by one machine’s RAM and CPU cores'],
        ['Execution model', 'Lazy DAG optimization via Catalyst & Tungsten', 'Eager step-by-step in-memory execution'],
        ['Overhead', 'Small job startup latency (~seconds)', 'Instant startup for small datasets (< few GB)'],
        ['Fault tolerance', 'Lineage-based task recomputation on failed nodes', 'Entire script crashes and restarts from scratch'],
        ['Best workload', 'Multi-GB/TB joins, logs, lakes & streaming', 'Quick EDA, small API pulls & local unit tests']
      ],
      verdict: 'Use Pandas or single-node SQL when data fits comfortably in memory. Switch to Apache Spark once datasets outgrow one machine, require horizontal scaling or live in distributed Parquet/Delta lakes.'
    },
    codeSnippet: {
      title: 'Inspecting Spark physical plans & avoiding unnecessary shuffles',
      lang: 'python',
      code: `from pyspark.sql import functions as F

orders = spark.read.parquet("data/orders/")
stores = spark.read.parquet("data/stores/")

# Broadcast small lookup table to eliminate huge shuffle exchange
enriched = (orders
    .join(F.broadcast(stores), "store_id", "inner")
    .groupBy("region", "order_date")
    .agg(F.sum("amount").alias("total_sales")))

# Verify BroadcastHashJoin & zero unnecessary sort/shuffle in the plan
enriched.explain(mode="formatted")`,
      note: 'Checking `.explain(mode="formatted")` before running expensive production jobs catches costly SortMergeJoins and missing partition pruning early.'
    },
    schema: [['stage_id', 'INT', 'Physical DAG stage boundary at shuffle'], ['num_partitions', 'INT', 'Parallel tasks executed per stage'], ['shuffle_read_mb', 'DOUBLE', 'Data moved across executors via network'], ['spill_disk_mb', 'DOUBLE', 'Memory overflow harming speed'], ['duration_sec', 'DOUBLE', 'Total wall-clock stage execution time']],
    extraProjects: [
      { title: 'Spark UI Shuffle & Broadcast Join Benchmark', level: 'Intermediate', stack: 'Spark SQL · Broadcast · AQE · Spark UI', flow: 'Baseline SortMerge → Inspect DAG → Broadcast + AQE → Compare', challenge: 'Measuring real shuffle-read reduction cleanly on skewed synthetic data.', outcome: 'Benchmark table comparing execution time, stages and shuffle bytes.' },
      { title: 'Partition Sizing & Small-Files Remediation Job', level: 'Production', stack: 'Repartition · Coalesce · Parquet · File Metrics', flow: '1,000 tiny files → Analyze size → Repartition write → Verify ~128MB', challenge: 'Preventing skew while eliminating excessive metadata listing overhead.', outcome: 'Reusable compaction script with before/after read-speed proof.' }
    ],
    mistakes: [
      ['Assuming transformations execute immediately when written', 'Remember lazy evaluation: actions (count, write, show) trigger the full DAG plan.'],
      ['Using repartition(1) on massive datasets just to get one file', 'That forces all data onto one executor causing OOM — target 128 MB–1 GB files.'],
      ['Ignoring skew where 1 task runs 10× longer than 199 others', 'Inspect Spark UI task quantiles; apply AQE skew joins, broadcast or key salting.'],
      ['Calling cache() on DataFrames used only once', 'Caching wastes executor memory unless a DataFrame feeds multiple actions.'],
      ['Skipping explicit schemas on raw CSV/JSON reads', 'inferSchema adds an extra full scan and risks silent type drift in production.'],
      ['Running repeated count() actions just for debugging in production', 'Remove unnecessary actions — every action re-triggers upstream DAG computation.']
    ],
    interviewQas: [
      ['Explain driver vs executors in Apache Spark.', 'The driver coordinates the SparkSession, plans the DAG and schedules tasks. Executors run parallel tasks on worker nodes, compute partitions and store cached data.'],
      ['What is the difference between narrow and wide transformations?', 'Narrow transformations (filter, map, select) process each partition locally with zero network transfer. Wide transformations (groupBy, join, distinct) trigger shuffles across nodes.'],
      ['How does lazy evaluation help Spark optimize jobs?', 'By waiting until an action executes, Catalyst combines filters, pushes predicates down to Parquet storage and prunes unused columns across the whole plan.'],
      ['Compare repartition() vs coalesce().', 'repartition() performs a full shuffle to increase or balance partitions evenly. coalesce() merges existing partitions without a full shuffle to reduce file counts cheaply.'],
      ['What is Adaptive Query Execution (AQE)?', 'AQE adjusts physical execution plans at runtime using real stage statistics — coalescing shuffle partitions, converting joins to broadcast and splitting skewed partitions dynamically.'],
      ['Why is a Shuffle expensive?', 'Shuffles serialize data, write intermediate files to disk, transfer across the cluster network and read back into memory — creating disk, CPU and network bottlenecks.']
    ],
    roles: ['Apache Spark Engineer', 'Big Data Engineer', 'PySpark Developer', 'Databricks Engineer', 'Cloud Data Engineer']
  },

  'PySpark': {
    useCases: [
      ['Modular ETL', 'Testable DataFrame Transformation Libraries', 'Build clean, reusable Python functions that read raw files with explicit schemas, standardize columns, deduplicate records and write Delta tables.', 'Makes large Spark pipelines readable, peer-reviewable and testable.'],
      ['Data Quality', 'Quarantine Pipelines for Corrupt Payloads', 'Parse malformed CSV/JSON safely using PERMISSIVE mode + `_corrupt_record` so valid records keep flowing while bad rows route for triage.', 'Prevents one bad vendor row from breaking midnight SLAs.'],
      ['Feature & KPI Builds', 'Window Deduplication & Rolling Metrics', 'Compute customer retention, running revenue totals, rank top products and resolve late-arriving duplicate events cleanly in distributed memory.', 'Delivers accurate Gold KPIs across billions of rows.'],
      ['Cloud Migration', 'Replacing Legacy Pandas & Shell Scripts', 'Convert fragile memory-bound Python batch scripts into scalable PySpark jobs running seamlessly on Databricks or Microsoft Fabric.', 'Future-proofs pipelines as data volumes multiply.']
    ],
    comparison: {
      title: 'PySpark vs Pandas (and Built-in Functions vs Python UDFs)',
      leftName: 'PySpark DataFrame / Built-in SQL',
      rightName: 'Pandas / Python Row UDFs',
      rows: [
        ['Execution engine', 'Distributed JVM / Catalyst / Photon vectorized execution', 'Single-node Python memory (or slow row serialization)'],
        ['Memory safety', 'Spills gracefully across cluster nodes', 'Crashes with MemoryError when data exceeds RAM'],
        ['Null & type safety', 'Explicit StructType schemas enforce strict contracts', 'Dynamic object inference can drift unexpectedly'],
        ['Best use case', 'Production ETL over GBs–TBs of Parquet/Delta', 'Small local exploration (< 1–2 GB) & unit assertions'],
        ['Performance tip', 'Always prefer `pyspark.sql.functions`', 'Use `pandas_udf` only if no built-in function exists']
      ],
      verdict: 'Write transformations with built-in PySpark functions whenever possible — they execute natively in compiled JVM/Photon code and run orders of magnitude faster than Python UDFs.'
    },
    codeSnippet: {
      title: 'Explicit schema read, null cleanup & window deduplication',
      lang: 'python',
      code: `from pyspark.sql import types as T, functions as F, Window

order_schema = T.StructType([
    T.StructField("order_id", T.StringType(), False),
    T.StructField("customer_id", T.StringType(), True),
    T.StructField("amount", T.DoubleType(), True),
    T.StructField("updated_at", T.TimestampType(), True),
    T.StructField("_corrupt_record", T.StringType(), True),
])

raw = spark.read.option("mode", "PERMISSIVE").schema(order_schema).json("raw/orders/")
bad_rows = raw.filter(F.col("_corrupt_record").isNotNull())
good_rows = raw.filter(F.col("_corrupt_record").isNull()).drop("_corrupt_record")

w = Window.partitionBy("order_id").orderBy(F.col("updated_at").desc())
dedup = good_rows.withColumn("rn", F.row_number().over(w)).filter("rn = 1").drop("rn")`,
      note: 'Separating corrupt records into a quarantine table keeps pipelines running while preserving full visibility into bad upstream payloads.'
    },
    schema: [['order_id', 'STRING', 'Non-null dedup & merge key'], ['customer_id', 'STRING', 'Join key to dimension tables'], ['amount', 'DOUBLE', 'Validated numeric measure'], ['updated_at', 'TIMESTAMP', 'Latest-record tie-breaker'], ['_corrupt_record', 'STRING', 'Captured bad JSON line for quarantine']],
    extraProjects: [
      { title: 'Real-Time E-Commerce PySpark ETL Pipeline', level: 'Intermediate', stack: 'PySpark · Window · Broadcast · Parquet/Delta', flow: 'Orders + Products → Dedup → Broadcast join → KPI Gold', challenge: 'Handling duplicate webhook events and NULL pricing cleanly.', outcome: 'Modular ETL job passing pytest DataFrame equality assertions.' },
      { title: 'PySpark Data Quality & Quarantine Framework', level: 'Production', stack: 'StructType · PERMISSIVE Mode · Expectations · Logs', flow: 'Raw JSON → Schema gate → Good to Silver / Bad to Quarantine', challenge: 'Quarantining malformed rows without crashing valid batches.', outcome: 'Audit report summarizing valid, rejected and duplicate row counts.' }
    ],
    mistakes: [
      ['Writing Python UDFs for string formatting, regex or date math', 'Use native `F.regexp_replace`, `F.to_date`, `F.when` built-ins instead.'],
      ['Calling `.collect()` inside loops over large DataFrames', 'Use distributed joins/windows — `.collect()` pulls everything onto driver RAM.'],
      ['Using `inferSchema=True` in production ETL pipelines', 'Define explicit `StructType` schemas to avoid extra scans and type surprises.'],
      ['Using `dropDuplicates()` blindly without ordering by timestamp', 'Use `Window.partitionBy().orderBy(desc())` + `row_number() == 1` to keep the latest row.'],
      ['Chaining `.withColumn()` inside a 100-iteration loop', 'Use a single `.select([...])` projection to keep the Catalyst query plan slim.'],
      ['Skipping unit tests on transformation functions', 'Keep transforms pure (`def clean(df): ...`) and test edge cases locally with pytest.']
    ],
    interviewQas: [
      ['Why should you avoid Python UDFs in PySpark?', 'Standard Python UDFs serialize every row between the JVM and Python worker processes, breaking Catalyst optimizations and slowing execution drastically compared to built-in functions.'],
      ['How do you pick the latest row per ID when duplicates arrive?', 'Use a Window partitioned by the business ID and ordered by `updated_at DESC`, assign `row_number()`, and filter where `rn == 1`.'],
      ['What is the difference between `mode=PERMISSIVE`, `DROPMALFORMED` and `FAILFAST`?', 'PERMISSIVE captures bad rows in `_corrupt_record` (best for quarantine); DROPMALFORMED silently skips them; FAILFAST aborts immediately on the first corrupt row.'],
      ['How do you handle NULL values safely in joins and aggregations?', 'Know that SQL inner joins drop NULL keys unless handled (`eqNullSafe` / `<=>`), and `COUNT(col)` ignores NULLs while `COUNT(*)` counts every row.'],
      ['What happens if you call `.withColumn()` inside a big Python loop?', 'It generates deeply nested Catalyst plans causing slow driver analysis or StackOverflowErrors. Pass a list of column expressions into `.select()` instead.'],
      ['When should you use `pandas_udf`?', 'Only when custom statistical/ML logic truly lacks a built-in Spark SQL function — `pandas_udf` uses Apache Arrow for vectorized batches, far faster than row UDFs.']
    ],
    roles: ['PySpark Data Engineer', 'Big Data Engineer', 'Azure Databricks Engineer', 'Microsoft Fabric DE', 'ETL Developer']
  },

  'Databricks': {
    useCases: [
      ['Lakehouse Platform', 'Unified Data Engineering, SQL & ML Workspace', 'Run collaborative notebooks, Delta Lake pipelines, SQL analytics warehouses and ML experiments over one governed cloud lake.', 'Eliminates brittle handoffs between engineering and analytics teams.'],
      ['Multi-Cloud Freedom', 'Portable Workflows Across Azure, AWS & GCP', 'Build Delta + PySpark assets once using open formats and Unity Catalog governance transferable across cloud providers.', 'Reduces single-vendor lock-in for global enterprises.'],
      ['Job Automation', 'Reliable Scheduled Databricks Workflows', 'Chain multi-task notebook/Python wheel DAGs with retries, alerts and ephemeral job clusters directly in production.', 'Controls cloud compute bills while keeping SLA reliability high.'],
      ['Enterprise Governance', 'Centralized Lineage & Row/Column Masking', 'Audit who read which table, trace column lineage across jobs and apply fine-grained access masks via Unity Catalog.', 'Simplifies compliance reviews across dozens of domains.']
    ],
    comparison: {
      title: 'Databricks vs Traditional Cloud Data Warehouse',
      leftName: 'Databricks Lakehouse',
      rightName: 'Traditional Cloud DW',
      rows: [
        ['Data types', 'Structured, semi-structured JSON, streams & ML files', 'Primarily structured tabular SQL data'],
        ['Storage model', 'Open Delta Lake / Parquet in your cloud account', 'Often managed proprietary internal storage'],
        ['Compute flexibility', 'PySpark, SQL, Photon, Python ML & streaming', 'SQL-centric analytical execution'],
        ['Governance', 'Unity Catalog across tables, files & ML models', 'Warehouse-scoped roles & SQL permissions'],
        ['Best fit', 'Combined ETL, big data, streaming, ML & BI', 'Pure SQL reporting teams with tabular data only']
      ],
      verdict: 'Databricks unifies raw lake flexibility, Delta ACID reliability, SQL speed (Photon) and ML inside one platform — making it ideal for modern end-to-end data engineering teams.'
    },
    codeSnippet: {
      title: 'Parameterized Databricks Workflow notebook snippet',
      lang: 'python',
      code: `# Accept runtime parameters cleanly from Databricks Workflows
dbutils.widgets.text("env", "dev")
dbutils.widgets.text("run_date", "2026-12-25")

env = dbutils.widgets.get("env")
run_date = dbutils.widgets.get("run_date")

target_table = f"{env}.silver.orders"
df = spark.table(f"{env}.bronze.orders").filter(f"order_date = '{run_date}'")
df.write.format("delta").mode("append").saveAsTable(target_table)

dbutils.notebook.exit(f"OK: loaded {df.count()} rows into {target_table}")`,
      note: 'Using widgets and environment-prefixed Unity Catalog names keeps the exact same notebook code running safely across Dev, Staging and Prod.'
    },
    schema: [['catalog', 'STRING', 'Environment or domain (dev/prod)'], ['schema', 'STRING', 'Medallion layer (bronze/silver/gold)'], ['table_name', 'STRING', 'Governed Delta table name'], ['run_date', 'DATE', 'Parameterized workflow slice date'], ['job_status', 'STRING', 'Workflow exit status & audit message']],
    extraProjects: [
      { title: 'Multi-Task Databricks Workflow DAG with Alerts', level: 'Intermediate', stack: 'Databricks Workflows · Widgets · Job Clusters · Alerts', flow: 'Ingest task → Parallel Silver tasks → Gold agg → Email alert', challenge: 'Passing parameters cleanly between upstream and downstream tasks.', outcome: 'Scheduled DAG using cheap ephemeral job clusters and failure notifications.' },
      { title: 'Unity Catalog 3-Level Namespace Governance Setup', level: 'Production', stack: 'Unity Catalog · External Locations · Lineage · SQL', flow: 'Cloud storage → Catalogs → Roles & masks → Lineage view', challenge: 'Enforcing environment separation and column masking for PII.', outcome: 'Clean governance blueprint covering Dev/Prod catalogs and audit queries.' }
    ],
    mistakes: [
      ['Leaving heavy interactive All-Purpose clusters running idle', 'Configure short auto-termination timeouts and use Job clusters for scheduled runs.'],
      ['Hardcoding `prod.` table names inside notebook cells', 'Parameterize catalog/schema names via widgets or Asset Bundles (`DABs`).'],
      ['Using `display()` or `count()` excessively across production loops', 'Keep logging lean; excessive actions double cluster runtime and cost.'],
      ['Mixing secrets directly inside Git-committed notebooks', 'Read all API keys and tokens via Databricks Secret Scopes (`dbutils.secrets`).'],
      ['Skipping cluster policies in shared workspaces', 'Apply policies capping max nodes and enforcing Photon/auto-termination defaults.'],
      ['Treating notebooks as unversioned scratchpads forever', 'Sync Repos/Git folders, extract reusable Python modules and review PRs.']
    ],
    interviewQas: [
      ['Explain the 3-level namespace in Databricks Unity Catalog.', '`catalog.schema.table` — typically mapping environment/domain to catalog (e.g., `prod_finance`), layer to schema (`silver`), and dataset to table (`orders`).'],
      ['What is Photon in Databricks?', 'Photon is a vectorized C++ execution engine built to accelerate Spark SQL and DataFrame queries dramatically over Delta/Parquet storage.'],
      ['How do you store secrets safely inside Databricks?', 'Store them in Databricks Secret Scopes (backed by Azure Key Vault or AWS Secrets Manager) and fetch at runtime with `dbutils.secrets.get()`.'],
      ['What is the difference between a Notebook task and a Python Wheel task?', 'Notebook tasks suit rapid exploration and orchestration glue; Python Wheel tasks package versioned, unit-tested `.whl` libraries for mature production jobs.'],
      ['How do Databricks Asset Bundles (DABs) improve CI/CD?', 'DABs define jobs, clusters, permissions and catalogs as declarative YAML code checked into Git and promoted cleanly across Dev, Staging and Prod.'],
      ['What are Serverless SQL Warehouses?', 'Elastic SQL compute managed by Databricks that starts in seconds, auto-scales for concurrent BI users and auto-stops to eliminate idle cost.']
    ],
    roles: ['Databricks Data Engineer', 'Big Data Engineer', 'PySpark Engineer', 'Lakehouse Architect', 'Cloud Data Engineer']
  },

  'Delta Lake': {
    useCases: [
      ['Reliable Lakehouses', 'ACID Transactions Over Cheap Object Storage', 'Replace fragile raw Parquet overwrites with atomic commits backed by `_delta_log` so readers never see half-written folders.', 'Eliminates corrupted reports during concurrent writes and crashes.'],
      ['Incremental CDC', 'Upserts, Deletes & Change Data Feed (CDF)', 'Apply GDPR deletes, late-arriving order updates and incremental downstream syncs cleanly via SQL `MERGE` and Change Data Feed.', 'Avoids expensive full-table reloads on every update batch.'],
      ['Data Auditing', 'Time Travel Rollbacks & Reproducible ML', 'Query exact historical snapshots (`VERSION AS OF`) to debug bugs, audit compliance or reproduce prior ML training datasets.', 'Saves days of recovery work when a bad upstream load lands.'],
      ['Schema Protection', 'Strict Enforcement vs Controlled Evolution', 'Block malformed vendor columns automatically while allowing approved new fields via explicit `mergeSchema` rules.', 'Stops silent data corruption before hitting Gold dashboards.']
    ],
    comparison: {
      title: 'Delta Lake vs Raw Parquet Files',
      leftName: 'Delta Lake',
      rightName: 'Raw Parquet',
      rows: [
        ['ACID transactions', 'Full atomic commits via `_delta_log` JSON/checkpoints', 'None — crashed jobs leave partial corrupt files'],
        ['UPDATE / DELETE / MERGE', 'Native SQL & PySpark DML support', 'Must read, modify and overwrite whole partitions manually'],
        ['Schema enforcement', 'Built-in write-time validation & evolution flags', 'Silent schema mismatches across folder files'],
        ['Time Travel', 'Query any retained commit version or timestamp', 'Only current overwritten folder state exists'],
        ['Performance tuning', 'OPTIMIZE, Z-ORDER / Liquid Clustering & stats', 'Manual file compaction and directory pruning only']
      ],
      verdict: 'Keep raw source formats in Bronze if needed for fidelity, but always store Silver and Gold analytical tables as Delta Lake — you retain open Parquet storage while gaining database-grade reliability.'
    },
    codeSnippet: {
      title: 'Delta MERGE, Time Travel check & table maintenance',
      lang: 'sql',
      code: `-- Atomic upsert + delete handling
MERGE INTO silver.customers AS t
USING staging.customers_delta AS s
ON t.customer_id = s.customer_id
WHEN MATCHED AND s.op = 'D' THEN DELETE
WHEN MATCHED THEN UPDATE SET t.city = s.city, t.updated_at = s.updated_at
WHEN NOT MATCHED AND s.op <> 'D' THEN INSERT *;

-- Audit historical version prior to a bad load
SELECT COUNT(*) FROM silver.customers VERSION AS OF 12;

-- Compact small files & co-locate frequently filtered columns
OPTIMIZE silver.customers ZORDER BY (customer_id, region);`,
      note: 'Always run `VACUUM` with at least 7 days retention unless you have verified zero long-running readers or Time Travel dependencies.'
    },
    schema: [['version', 'BIGINT', 'Monotonic commit number in _delta_log'], ['timestamp', 'TIMESTAMP', 'Exact atomic commit timestamp'], ['operation', 'STRING', 'WRITE, MERGE, DELETE, OPTIMIZE, VACUUM'], ['numOutputRows', 'BIGINT', 'Rows affected during transaction'], ['numAddedFiles', 'INT', 'Parquet files committed to snapshot']],
    extraProjects: [
      { title: 'Delta Time Travel Rollback & Audit Recovery Drill', level: 'Intermediate', stack: 'Delta Lake · _delta_log · RESTORE · History', flow: 'Bad update → Inspect history → Query prior version → RESTORE TABLE', challenge: 'Verifying row-level diffs accurately before executing a table restore.', outcome: 'Zero-data-loss recovery script documented with commit version evidence.' },
      { title: 'Delta Change Data Feed (CDF) Incremental Propagation', level: 'Production', stack: 'Delta CDF · MERGE · Downstream Gold Sync', flow: 'Silver CDF enabled → Read changes only → MERGE into Gold', challenge: 'Tracking commit versions cleanly so downstream jobs never double-apply deletes.', outcome: 'Fast incremental Gold sync processing only modified keys.' }
    ],
    mistakes: [
      ['Manually deleting Parquet files inside a Delta table folder', 'Always use `DELETE` or `VACUUM` — manual deletes corrupt `_delta_log` references.'],
      ['Enabling `mergeSchema=true` globally without reviewing drift', 'Keep strict enforcement on Silver/Gold; allow controlled schema evolution intentionally.'],
      ['Overusing `ZORDER BY` on 6+ unrelated columns at once', 'Co-locate strictly on 1–3 high-cardinality columns used frequently in WHERE filters.'],
      ['Running `VACUUM RETAIN 0 HOURS` in active production', 'Default 168-hour retention protects concurrent readers and rollback safety.'],
      ['Skipping `OPTIMIZE` after frequent small-batch streaming merges', 'Regular compaction prevents metadata slowdowns from thousands of tiny files.'],
      ['Writing without idempotent `MERGE` keys when replaying batches', 'Duplicate appends corrupt aggregations; always deduplicate and key MERGE statements.']
    ],
    interviewQas: [
      ['How does `_delta_log` guarantee ACID transactions?', 'Every commit writes a sequential ordered JSON file listing added/removed Parquet files. Writers use optimistic concurrency control so readers always observe complete committed snapshots.'],
      ['What happens internally during a Delta `UPDATE` or `DELETE`?', 'Because Parquet files are immutable, Delta writes new Parquet files containing updated/remaining rows and commits a log entry marking the old files removed (copy-on-write, or deletion vectors if enabled).'],
      ['Explain `OPTIMIZE` vs `VACUUM`.', 'OPTIMIZE compacts many small Parquet files into larger optimally sized files (and applies Z-ORDER/V-Order). VACUUM permanently deletes unreferenced obsolete files older than retention.'],
      ['What is Delta Change Data Feed (CDF)?', 'CDF exposes row-level `insert`, `update_preimage`, `update_postimage` and `delete` events between commit versions so downstream jobs process only incremental changes.'],
      ['Why can disabling schema enforcement hurt Silver/Gold tables?', 'Silent type changes or unexpected columns break downstream BI queries and corrupt historical metrics before engineers notice.'],
      ['How do you recover a table after an accidental bad `DELETE`?', 'Check `DESCRIBE HISTORY table`, verify the good prior version using `VERSION AS OF`, and run `RESTORE TABLE table TO VERSION AS OF <n>`.']
    ],
    roles: ['Delta Lake Engineer', 'Lakehouse Engineer', 'Databricks Data Engineer', 'Microsoft Fabric DE', 'Big Data Engineer']
  },

  'Medallion Architecture': {
    useCases: [
      ['Enterprise Lakehouse', 'Standardized Bronze / Silver / Gold Contracts', 'Give ingestion, engineering and analytics teams crystal-clear layer responsibilities so data quality improves progressively.', 'Prevents messy “data swamp” folders with unknown trust levels.'],
      ['Safe Recovery', 'Rebuilding Downstream Models from Immutable Bronze', 'Fix a transformation bug in Silver or Gold and replay history deterministically without re-extracting source ERP systems.', 'Reduces recovery time and load on operational databases.'],
      ['Privacy Compliance', 'Masking PII Between Bronze and Silver', 'Restrict raw Bronze to pipeline service identities, mask/tokenize PII inside Silver, and publish safe analytics products in Gold.', 'Satisfies least-privilege security while keeping analysts productive.'],
      ['Metric Consistency', 'Single Source of Truth KPIs in Gold', 'Centralize business rules (net revenue, active churn, SLA hit rate) inside curated Gold tables instead of duplicating logic across BI dashboards.', 'Eliminates conflicting executive reports across departments.']
    ],
    comparison: {
      title: 'Bronze vs Silver vs Gold Layer Responsibilities',
      leftName: 'Bronze / Silver Layers',
      rightName: 'Gold Layer (Data Product)',
      rows: [
        ['Data fidelity', 'Bronze: exact raw + audit cols; Silver: cleaned & conformed', 'Aggregated, business-modeled star schemas & KPIs'],
        ['Primary audience', 'Data engineers & replay/audit workflows', 'Analysts, BI dashboards, executives & ML consumers'],
        ['Schema style', 'Source-aligned (Bronze) → normalized entities (Silver)', 'Dimensional facts/dims or wide feature marts'],
        ['Security scope', 'Restricted tightly; PII tokenized in Silver', 'Broad read-only access scoped by domain'],
        ['Key rule', 'Never overwrite raw Bronze history casually', 'Optimize heavily (V-Order/Z-ORDER) for fast reads']
      ],
      verdict: 'Clear boundaries keep medallion architectures clean: Bronze preserves truth, Silver guarantees quality and Gold delivers speed and business meaning.'
    },
    codeSnippet: {
      title: 'Audit metadata columns added on every Bronze ingestion',
      lang: 'python',
      code: `from pyspark.sql import functions as F

bronze_df = (raw_df
    .withColumn("_ingest_ts", F.current_timestamp())
    .withColumn("_source_system", F.lit("erp_orders"))
    .withColumn("_batch_id", F.lit(run_id))
    .withColumn("_source_file", F.input_file_name()))

bronze_df.write.format("delta").mode("append").saveAsTable("bronze.erp_orders")`,
      note: 'Adding `_ingest_ts`, `_source_system`, `_batch_id` and `_source_file` in Bronze makes debugging, lineage and targeted backfills effortless.'
    },
    schema: [['layer', 'STRING', 'bronze, silver or gold'], ['contract_owner', 'STRING', 'Team accountable for schema/SLAs'], ['quality_rule', 'STRING', 'Null, uniqueness or range assertion'], ['quarantine_path', 'STRING', 'Rejected record storage location'], ['sla_freshness', 'STRING', 'Max acceptable lag for consumers']],
    extraProjects: [
      { title: 'Multi-Domain Medallion Data Contract & Quality Gate', level: 'Intermediate', stack: 'Bronze/Silver/Gold · Delta · Expectations · Audit Log', flow: 'Raw drop → Quality gate → Quarantine bad → Trusted Silver/Gold', challenge: 'Designing reusable quality rules shared across multiple domains.', outcome: 'Working 3-layer build documenting exact contracts and SLAs per zone.' },
      { title: 'Full Replay & Bug-Fix Rebuild Exercise (Bronze → Gold)', level: 'Production', stack: 'Immutable Bronze · Idempotent Silver · KPI Reconcile', flow: 'Inject transform bug → Fix logic → Replay Silver/Gold → Verify totals', challenge: 'Rebuilding downstream layers cleanly without losing Bronze lineage.', outcome: 'Reproducible recovery runbook verified with before/after reconciliation.' }
    ],
    mistakes: [
      ['Transforming business KPIs directly inside the Bronze layer', 'Keep Bronze faithful to source so transformation bugs can always be replayed cleanly.'],
      ['Giving BI analysts direct access to raw Bronze PII folders', 'Restrict Bronze strictly to engineers and serve masked, modeled tables in Gold.'],
      ['Skipping a quarantine path for invalid Silver records', 'Log and route bad rows with failure reasons instead of dropping them silently.'],
      ['Forcing 3 layers even for tiny one-off lookups with zero benefit', 'Keep layer count purposeful — add extra hops only when quality/reuse improves.'],
      ['Duplicating business definitions inside individual Power BI reports', 'Compute authoritative revenue, retention and status logic once in Gold.'],
      ['Neglecting ingestion audit metadata columns in Bronze', 'Always stamp `_ingest_ts`, `_batch_id` and source file lineage at arrival.']
    ],
    interviewQas: [
      ['Why is Bronze kept immutable/append-only?', 'Preserving raw unmodified source history lets you audit discrepancies, debug upstream bugs and replay Silver/Gold transformations safely without touching source systems again.'],
      ['What transformations belong in Silver vs Gold?', 'Silver handles technical conformance: types, deduplication, null rules, PII masking and joins. Gold handles business logic: star schemas, KPI aggregations and domain marts.'],
      ['Can a Bronze layer be deleted after Silver runs?', 'Usually no — retain Bronze under cost-effective lifecycle tiers (Cool/Archive) so compliance audits and historical replays remain possible.'],
      ['How do you prevent Silver pipelines from failing on one corrupt record?', 'Validate records against explicit schemas and quality rules, routing invalid rows into a quarantine table while committing clean rows to Silver.'],
      ['Does every table need to be copied physically across all 3 layers?', 'Not always — views work for lightweight shaping, though physical Delta tables are best when performance, isolation, masking or replay benefits justify storage.'],
      ['How do you explain medallion architecture to business stakeholders?', 'Raw inbox (Bronze) → Cleaned trusted records (Silver) → Ready-to-use business scorecards (Gold).']
    ],
    roles: ['Data Architect', 'Lakehouse Engineer', 'Azure / Fabric DE', 'Analytics Engineer', 'Data Quality Engineer']
  },

  'Lakehouse Architecture': {
    useCases: [
      ['Modernizing Legacy DW', 'Merging Data Lakes & Warehouses into One Copy', 'Eliminate fragile double-storage pipelines moving files from raw object lakes into expensive proprietary warehouses.', 'Cuts storage duplication, sync failures and platform cost.'],
      ['Open Formats', 'Vendor-Neutral Delta / Parquet Foundations', 'Store authoritative tables in open columnar formats readable by Spark, T-SQL, Trino, DuckDB and BI tools simultaneously.', 'Protects long-term architecture flexibility.'],
      ['Unified Batch + Stream', 'Serving Real-Time & Historical Data Together', 'Feed continuous event streams and nightly batch extracts into the same medallion Delta tables seamlessly.', 'Simplifies pipelines and prevents Lambda-style duplicated logic.'],
      ['BI + AI Readiness', 'Powering Dashboards & ML from One Source', 'Expose Gold star schemas to Direct Lake/SQL BI while serving versioned Silver tables directly to ML feature pipelines.', 'Ensures models and executive reports agree on underlying facts.']
    ],
    comparison: {
      title: 'Data Lake vs Data Warehouse vs Lakehouse',
      leftName: 'Classic Lake / Warehouse',
      rightName: 'Modern Lakehouse',
      rows: [
        ['Data types', 'Lake: all files / DW: structured SQL tables only', 'All types: structured, JSON, logs, streams & ML'],
        ['ACID reliability', 'Lake: weak / DW: strong transactions', 'Strong ACID via Delta Lake / Iceberg logs'],
        ['Storage cost', 'Lake: very low / DW: high managed storage', 'Low cloud object storage (ADLS/S3/OneLake)'],
        ['BI speed', 'Lake: slower scans / DW: fast MPP SQL', 'Fast SQL via V-Order, Photon, caching & Direct Lake'],
        ['Governance', 'Split tools & duplicate copies', 'Unified catalog, lineage & single-copy governance']
      ],
      verdict: 'The Lakehouse architecture captures the best of both worlds: low-cost open object storage for every data type plus warehouse-grade ACID reliability, governance and SQL BI performance.'
    },
    codeSnippet: {
      title: 'Architecture Decision Record (ADR) template snippet',
      lang: 'text',
      code: `ADR-001: Standardize Silver & Gold on Open Lakehouse (Delta-Parquet)
Status:   Accepted
Context:  Separate ADLS raw lake + proprietary DW doubled ETL lag & storage cost.
Decision: Store Bronze raw as-is; store Silver & Gold in ACID Delta-Parquet
          accessible via Spark, SQL Endpoints and Direct Lake BI.
Tradeoffs:+ Single authoritative copy, Time Travel, zero vendor lock-in
          - Requires scheduled OPTIMIZE/VACUUM and governance conventions`,
      note: 'Documenting tradeoffs in short Architecture Decision Records (ADRs) makes technical interviews and production reviews far clearer.'
    },
    schema: [['adr_id', 'STRING', 'Architecture decision reference'], ['format', 'STRING', 'Delta Lake, Parquet or Iceberg'], ['compute_engine', 'STRING', 'Spark, Photon SQL, Fabric Warehouse'], ['sla_tier', 'STRING', 'Batch hourly, daily or streaming'], ['governance_tool', 'STRING', 'Unity Catalog or Purview/OneLake']],
    extraProjects: [
      { title: 'Enterprise Lakehouse ADR & Cost Tradeoff Blueprint', level: 'Intermediate', stack: 'Architecture · Delta/Iceberg · ADRs · FinOps', flow: 'Requirements → Compare Lake/DW/LH → ADR → Reference diagram', challenge: 'Quantifying storage vs compute tradeoffs honestly for stakeholders.', outcome: 'Executive-ready architecture pack defending every platform choice.' },
      { title: 'Open Table Format Interoperability Proof of Concept', level: 'Production', stack: 'Delta Lake · Spark · SQL Endpoint · Direct Lake', flow: 'Single Delta write → Read via Spark → Read via SQL → BI', challenge: 'Verifying schema/type compatibility across three distinct query engines.', outcome: 'Verified zero-copy consumption test matrix with notes.' }
    ],
    mistakes: [
      ['Assuming “Lakehouse” means zero modeling or governance effort', 'Star schemas, grain clarity, ACLs and data contracts remain essential.'],
      ['Copying the same table into 5 different proprietary engines', 'Keep one canonical Delta-Parquet copy and expose read views/shortcuts.'],
      ['Ignoring operational maintenance jobs (compaction & vacuum)', 'Budget regular table hygiene to keep storage fast and costs predictable.'],
      ['Forgetting compute-vs-storage separation when scaling teams', 'Size ephemeral compute pools per workload instead of running one giant cluster.'],
      ['Choosing Lambda dual-codebases when unified streaming works', 'Use unified streaming/batch Delta layers to eliminate divergent business logic.'],
      ['Skipping clear cost attribution tags across domains', 'Tag workspaces, catalogs and clusters so teams understand real compute spend.']
    ],
    interviewQas: [
      ['What core problem triggered the rise of Lakehouse architectures?', 'Traditional dual architectures forced companies to copy data from cheap raw lakes into expensive proprietary warehouses — doubling ETL failures, staleness and storage costs.'],
      ['What makes an open table format like Delta Lake or Iceberg critical?', 'They add transaction logs, schema enforcement, Time Travel and metadata statistics directly onto open Parquet files stored inside customer-owned object storage.'],
      ['How does Lakehouse differ from Lambda Architecture?', 'Lambda maintained separate batch and speed pipelines with duplicate code. A Lakehouse unifies batch and streaming into shared ACID Delta layers.'],
      ['What are the key layers inside a Lakehouse governance model?', 'Storage encryption/ACLs, centralized catalog namespaces, row/column masking, data quality contracts, lineage tracking and cost monitoring.'],
      ['Is Delta Lake the only Lakehouse table format?', 'No — Apache Iceberg and Apache Hudi solve similar ACID challenges. Delta dominates Databricks and Microsoft Fabric ecosystems.'],
      ['When might a pure relational DW still win?', 'For small, purely structured teams using heavy procedural T-SQL with zero streaming, unstructured data or Python/ML requirements.']
    ],
    roles: ['Data Architect', 'Principal / Lead DE', 'Lakehouse Engineer', 'Cloud Platform Architect', 'Azure / Fabric DE']
  },

  'ETL and ELT': {
    useCases: [
      ['Cloud Warehousing', 'High-Speed ELT into Modern Cloud Lakes', 'Land raw source extracts rapidly into Bronze staging and run scalable SQL/Spark transformations inside elastic cloud compute.', 'Shortens ingestion windows and preserves raw data for replay.'],
      ['Privacy-First EtLT', 'Pre-Load PII Masking Before Staging', 'Hash or drop restricted fields (SSN, card numbers) during extraction before sensitive raw data ever hits shared cloud staging.', 'Reduces compliance footprint and audit risk significantly.'],
      ['Incremental Sync', 'Watermark & CDC Loading Over Massive Tables', 'Extract only new or modified rows since the last successful commit instead of scanning multi-billion-row source tables nightly.', 'Saves source CPU, network bandwidth and cloud runtime bills.'],
      ['Data Quality', 'Post-Load Reconciliation & Zero-Duplicate Audits', 'Reconcile source row counts, key uniqueness and control totals automatically after every transformation batch.', 'Builds durable business trust in analytical outputs.']
    ],
    comparison: {
      title: 'ETL vs ELT vs EtLT Architecture Patterns',
      leftName: 'Traditional ETL',
      rightName: 'Modern ELT / EtLT',
      rows: [
        ['Transform timing', 'Before loading into target warehouse', 'After landing raw data inside lake/warehouse (EtLT masks PII first)'],
        ['Compute engine', 'External ETL server (e.g., SSIS/Informatica)', 'Target cloud compute (Spark, Databricks, Fabric, SQL)'],
        ['Raw data preserved?', 'Usually discarded after transformation', 'Preserved in immutable Bronze for future replay'],
        ['Schema agility', 'Rigid — new fields require pipeline rework', 'Flexible — transform raw JSON/cols later as needed'],
        ['Best use case', 'Legacy fixed servers or strict PII filtering', 'Cloud lakes, Lakehouses & evolving analytics needs']
      ],
      verdict: 'Modern cloud platforms favor ELT (or EtLT when PII must be masked in flight) because cheap cloud storage and elastic Spark/SQL compute let you load fast and re-transform anytime.'
    },
    codeSnippet: {
      title: 'Reconciling source vs target totals after an incremental load',
      lang: 'sql',
      code: `-- Automated post-load reconciliation gate comparing staging vs target
WITH src AS (
    SELECT COUNT(*) AS cnt, COALESCE(SUM(amount), 0) AS total_amt
    FROM stg.orders_slice WHERE load_date = '2026-12-25'
),
tgt AS (
    SELECT COUNT(*) AS cnt, COALESCE(SUM(amount), 0) AS total_amt
    FROM gold.orders WHERE load_date = '2026-12-25'
)
SELECT
    src.cnt AS src_rows, tgt.cnt AS tgt_rows,
    src.total_amt - tgt.total_amt AS amount_diff,
    CASE WHEN src.cnt = tgt.cnt AND src.total_amt = tgt.total_amt
         THEN 'PASS' ELSE 'FAIL' END AS recon_status
FROM src CROSS JOIN tgt;`,
      note: 'Row counts alone miss silent numeric corruption — always reconcile key financial sums alongside row counts.'
    },
    schema: [['load_type', 'STRING', 'FULL, INCREMENTAL or CDC'], ['watermark_start', 'TIMESTAMP', 'Inclusive/exclusive lower slice bound'], ['watermark_end', 'TIMESTAMP', 'Committed upper slice bound'], ['rows_src', 'BIGINT', 'Source extract record count'], ['recon_status', 'STRING', 'PASS or FAIL check result']],
    extraProjects: [
      { title: 'EtLT Privacy-First PII Tokenization Pipeline', level: 'Intermediate', stack: 'Python · SHA-256 Salt · Staging · SQL Transform', flow: 'Raw PII → Pre-load mask → Immutable stage → Analytics transform', challenge: 'Joining customers consistently across tables without storing raw emails.', outcome: 'Deterministic salted-hash loader verified with zero raw PII leakage.' },
      { title: 'Idempotent Replay & Late-Arriving Data Lab', level: 'Production', stack: 'Watermarks · SCD2 · MERGE · Reconciliation SQL', flow: 'Day 1 load → Late Day 1 row → Safe replay → Zero duplicates', challenge: 'Handling records whose event date precedes their updated timestamp.', outcome: 'Verified backfill pipeline passing duplicate and sum-check gates.' }
    ],
    mistakes: [
      ['Using full-table truncate-and-reload on huge historical tables', 'Switch to watermark or CDC incremental strategies to lower cost and risk.'],
      ['Assuming `updated_at` never misses hard DELETE operations', 'Capture soft-delete flags, Change Tracking or CDC logs when deletes occur.'],
      ['Checking only row counts and skipping monetary sum checks', 'Reconcile nulls, distinct keys and key metric sums after critical batches.'],
      ['Transforming away raw fields before writing to cloud staging', 'Keep immutable raw staging (except regulated PII requiring EtLT masking).'],
      ['Failing to make reruns idempotent across partial failures', 'Design deterministic partition overwrites or MERGE keys for safe replays.'],
      ['Ignoring timezone mismatches between source DBs and cloud sinks', 'Normalize all pipeline timestamps to UTC during ingestion.']
    ],
    interviewQas: [
      ['Explain the practical difference between ETL and ELT.', 'ETL transforms data on an external engine before loading into storage. ELT loads raw data first into scalable cloud lakes/warehouses and transforms inside target compute.'],
      ['What is EtLT and why do regulated teams use it?', 'EtLT adds a lightweight pre-load transform step (the little “t”) to strip, mask or encrypt sensitive PII before landing raw data in cloud staging.'],
      ['How do you design an idempotent incremental load?', 'Use explicit upper/lower bounds, deterministic overwrite partitions or MERGE keys, and update watermarks strictly after validation passes.'],
      ['How do you detect hard deletes during incremental extraction?', 'Use soft-delete columns (`is_deleted`), database CDC/Change Tracking, or periodic primary-key reconciliation snapshots.'],
      ['What is the danger of relying on `MAX(id)` for updates?', 'Auto-increment IDs only capture new INSERTs — they completely miss UPDATEs to older rows. Use `updated_at` timestamps or CDC logs instead.'],
      ['Why is reconciliation critical in ETL/ELT?', 'A pipeline can succeed technically (green status) while dropping rows, duplicating joins or rounding decimals — reconciliation proves business correctness.']
    ],
    roles: ['ETL / ELT Developer', 'Data Pipeline Engineer', 'Azure Data Engineer', 'Analytics Engineer', 'Data Integration Specialist']
  },

  'Distributed Data Processing': {
    useCases: [
      ['High-Scale Joins', 'Balancing Skewed Keys Across Compute Clusters', 'Spot and eliminate hot-key bottlenecks where a single country, retailer or NULL key stalls 99% of worker nodes.', 'Brings multi-hour stalled jobs back down to minutes.'],
      ['Stream Elasticity', 'Parallel Event Consumption via Partitioned Topics', 'Scale Kafka/Event Hubs consumer groups horizontally across matching topic partitions without dropping or duplicating events.', 'Maintains steady sub-second lag during peak traffic spikes.'],
      ['Fault Recovery', 'Surviving Node Crashes Without Corrupt Output', 'Design stateless deterministic tasks, checkpoints and atomic commits so spot-instance evictions recover automatically.', 'Lets teams run cheaper spot compute reliably in production.'],
      ['Cost Engineering', 'Right-Sizing Cluster Memory & Shuffles', 'Analyze partition sizing, spill-to-disk metrics and serialization overhead to cut unnecessary cloud compute bills.', 'Delivers faster SLAs with fewer worker nodes.']
    ],
    comparison: {
      title: 'Hash vs Range Partitioning in Distributed Systems',
      leftName: 'Hash Partitioning',
      rightName: 'Range Partitioning',
      rows: [
        ['How keys split', 'Modulo of key hash (`hash(key) % N`)', 'Ordered contiguous intervals (e.g., date/ID ranges)'],
        ['Evenness', 'Usually uniform unless single key dominates', 'Can skew if recent dates carry far more traffic'],
        ['Range queries', 'Must scan all partitions for range filters', 'Prunes irrelevant partitions effortlessly'],
        ['Join locality', 'Fast co-located joins on identical hash key', 'Useful for sorted merges & time-series pruning'],
        ['Best use case', 'Uniform high-cardinality joins & aggregations', 'Date-filtered facts, time-series & ordered outputs']
      ],
      verdict: 'Use range/date partitioning for storage layouts queried by time windows, and hash partitioning (or salting for hot keys) for distributed in-memory joins and shuffles.'
    },
    codeSnippet: {
      title: 'Salting a heavily skewed join key in PySpark',
      lang: 'python',
      code: `from pyspark.sql import functions as F
N_BUCKETS = 10  # Spread hot key across 10 parallel tasks

# 1. Add random salt [0..N-1] to the skewed large fact table
salted_fact = fact_df.withColumn("salt", (F.rand() * N_BUCKETS).cast("int"))

# 2. Replicate matching dimension rows across every salt bucket
salts = spark.range(N_BUCKETS).withColumnRenamed("id", "salt")
salted_dim = dim_df.crossJoin(salts)

# 3. Join on composite key (key + salt) to balance executor workload
balanced = salted_fact.join(salted_dim, ["customer_id", "salt"], "inner").drop("salt")`,
      note: 'Salting is ideal when one massive key cannot fit in a broadcast join — test AQE skew handling first before adding custom salting complexity.'
    },
    schema: [['partition_id', 'INT', 'Parallel slice across worker cluster'], ['key_count', 'BIGINT', 'Records per key to detect skew'], ['skew_ratio', 'DOUBLE', 'Max task duration / median task duration'], ['spill_bytes', 'BIGINT', 'RAM overflow spilled to local disk'], ['retry_attempt', 'INT', 'Automatic fault-tolerant task replay']],
    extraProjects: [
      { title: 'Hot-Key Data Skew Diagnosis & Salting Lab', level: 'Intermediate', stack: 'Skew Profiling · Salting · AQE · Spark UI', flow: '90% NULL/hot key → Diagnose tail task → Salt join → Verify balance', challenge: 'Handling NULL keys separately from hot business IDs cleanly.', outcome: 'Visual task-duration comparison confirming balanced parallel execution.' },
      { title: 'Fault-Tolerant Checkpointed Worker Design', level: 'Production', stack: 'Idempotency · Checkpoints · Retries · Backpressure', flow: 'Simulate node kill → Auto retry → Atomic commit → Exact count', challenge: 'Preventing duplicate side effects during partial executor retries.', outcome: 'Reliability test report verifying exactly-once output totals.' }
    ],
    mistakes: [
      ['Assuming adding more worker nodes fixes a single hot-key skew', '100 idle nodes cannot speed up 1 overloaded partition — fix key balance first.'],
      ['Letting NULL join keys collapse onto a single executor task', 'Separate or filter NULL keys before heavy distributed joins.'],
      ['Ignoring disk spill metrics when tuning executor memory', 'Memory-to-disk spills cripple performance; increase partitions or executor RAM.'],
      ['Using overly tiny partitions creating massive scheduling overhead', 'Target ~100–256 MB per partition rather than thousands of kilobyte slices.'],
      ['Writing non-idempotent side effects inside distributed worker tasks', 'Tasks can retry on failure — ensure writes are atomic and repeatable.'],
      ['Forgetting data serialization cost across wide network shuffles', 'Filter rows and drop unused columns strictly BEFORE joining or grouping.']
    ],
    interviewQas: [
      ['What is data skew and how do you spot it?', 'Data skew occurs when a small subset of keys holds a disproportionate share of rows. In Spark UI, it shows up as 1–2 straggler tasks taking minutes while all others finish in seconds.'],
      ['List 4 ways to fix a skewed join in distributed processing.', '1) Broadcast the smaller side, 2) Enable Adaptive Query Execution (AQE) skew optimization, 3) Split/filter NULL or hot keys separately, 4) Apply key salting across buckets.'],
      ['What is the difference between parallelism and concurrency?', 'Parallelism executes multiple data slices simultaneously across distinct CPU cores/nodes; concurrency interleaves multiple independent jobs competing for shared resources.'],
      ['Why is backpressure important in distributed streaming?', 'Backpressure throttles incoming consumption rates when downstream sinks slow down, preventing memory crashes and cascading cluster outages.'],
      ['How do distributed engines achieve fault tolerance?', 'Through immutable partitions, lineage graphs (recomputing lost partitions), checkpointed offsets and atomic commit protocols (such as Delta `_delta_log`).'],
      ['What happens when an executor runs out of RAM during a shuffle?', 'It spills buffered data to local disk (increasing I/O latency dramatically) or crashes with an OOM error requiring partition tuning or more memory.']
    ],
    roles: ['Big Data Engineer', 'Distributed Systems DE', 'Apache Spark Engineer', 'Databricks Engineer', 'Platform Engineer']
  }
};
