export const coreDeDepth = {
  'SQL': {
    useCases: [
      ['Daily Analytics', 'KPI Reporting & Business Reconciliation', 'Combine orders, customers and payments tables using accurate joins, grouping and CASE buckets to verify daily operational totals.', 'Forms the core language of virtually every data role.'],
      ['Data Validation', 'Catching Duplicates, NULLs & Orphan Keys', 'Write quick LEFT ANTI checks, `HAVING COUNT(*) > 1` audits and NULL profiles before trusting upstream pipeline feeds.', 'Prevents silent data defects from reaching stakeholders.'],
      ['Data Transformation', 'Shaping Raw Staging into Reporting Views', 'Standardize dates, categories, totals and flags cleanly inside repeatable CTE-based SQL scripts ready for BI tools.', 'Makes business logic transparent and easy to audit.'],
      ['Interview Readiness', 'Clearing Live SQL Screening Rounds', 'Master core joins, aggregations, subqueries, `GROUP BY` and basic window rankings tested in almost every analyst and DE interview.', 'Builds speed and confidence under timed technical tests.']
    ],
    comparison: {
      title: 'WHERE vs HAVING & INNER JOIN vs LEFT JOIN',
      leftName: 'WHERE / INNER JOIN',
      rightName: 'HAVING / LEFT JOIN',
      rows: [
        ['Filter timing', '`WHERE` filters raw rows BEFORE grouping', '`HAVING` filters aggregated groups AFTER `GROUP BY`'],
        ['Aggregate use', 'Cannot reference `SUM()` or `COUNT()` directly', 'Designed specifically for aggregate conditions'],
        ['Join output', '`INNER JOIN` keeps ONLY matching keys on both sides', '`LEFT JOIN` keeps ALL left rows + NULLs when unmatched'],
        ['Common bug', 'Putting right-table filter in WHERE breaks LEFT JOIN', 'Move right-table condition into the `ON` clause'],
        ['Audit trick', 'Check join row counts before & after multiplying', 'Use `LEFT JOIN ... WHERE r.id IS NULL` to find orphans']
      ],
      verdict: 'Mastering join cardinality and execution order (`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`) eliminates 90% of subtle SQL bugs in real analytics and interviews.'
    },
    codeSnippet: {
      title: 'Clean CTE query finding duplicate orders & top customer spend',
      lang: 'sql',
      code: `-- 1. Check for orphan or duplicate orders cleanly
SELECT order_id, COUNT(*) AS dup_count
FROM raw_orders
GROUP BY order_id
HAVING COUNT(*) > 1;

-- 2. Monthly customer spend summary with safe NULL handling
WITH paid_orders AS (
    SELECT customer_id, order_id, COALESCE(amount, 0) AS net_amount, order_date
    FROM orders
    WHERE status = 'COMPLETED'
)
SELECT
    customer_id,
    COUNT(order_id) AS completed_orders,
    SUM(net_amount) AS total_spend
FROM paid_orders
GROUP BY customer_id
ORDER BY total_spend DESC;`,
      note: 'Using readable CTEs (`WITH ... AS`) breaks multi-step logic cleanly without confusing nested subqueries.'
    },
    schema: [['order_id', 'INT (PK)', 'Unique order identifier'], ['customer_id', 'INT (FK)', 'Links to customers master table'], ['status', 'VARCHAR(20)', 'COMPLETED, PENDING or CANCELLED'], ['amount', 'DECIMAL(10,2)', 'Order value (check NULLs & negatives)'], ['order_date', 'DATE', 'Transaction calendar date']],
    extraProjects: [
      { title: 'Customer Churn & Order Audit SQL Suite', level: 'Beginner', stack: 'SQL · JOINs · LEFT ANTI · GROUP BY · HAVING', flow: 'Raw tables → Orphan check → Duplicate audit → KPI summary', challenge: 'Spotting customers with zero orders without losing them in an INNER JOIN.', outcome: 'Clean validation script suite answering 12 real business questions.' },
      { title: 'Sales Cohort & Category Revenue SQL Dashboard Queries', level: 'Intermediate', stack: 'CTEs · CASE WHEN · Aggregations · Date Logic', flow: 'Orders + Products → Bucket tiers → Monthly pivot → Verify totals', challenge: 'Ensuring total revenue sums match exactly before and after grouping.', outcome: 'Reusable reporting view scripts ready for Power BI or Tableau.' }
    ],
    mistakes: [
      ['Putting a filter on the right table in `WHERE` after a `LEFT JOIN`', 'That silently turns it into an INNER JOIN — put it inside the `ON` clause.'],
      ['Confusing `COUNT(*)` with `COUNT(column)` when NULLs exist', '`COUNT(*)` counts all rows; `COUNT(col)` skips NULL values.'],
      ['Using `SELECT *` inside saved production views', 'List explicit columns to avoid breaking downstream dashboards when schemas grow.'],
      ['Ignoring accidental many-to-many join fan-out', 'Verify primary-key uniqueness on at least one join side before summing money.'],
      ['Filtering `col = NULL` instead of `col IS NULL`', 'In SQL three-valued logic, comparisons to NULL evaluate to UNKNOWN — always use `IS NULL`.'],
      ['Using `GROUP BY` without matching every non-aggregated SELECT column', 'Keep aggregates and grouping columns strictly aligned for portable SQL.']
    ],
    interviewQas: [
      ['What is the logical execution order of a SQL query?', '`FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT / TOP`.'],
      ['What is the difference between `DELETE`, `TRUNCATE` and `DROP`?', 'DELETE removes rows (supports WHERE & rollback). TRUNCATE clears all rows quickly resetting identity. DROP removes the entire table structure and data.'],
      ['How do you find records in Table A that are missing in Table B?', 'Use `LEFT JOIN B ON A.id = B.id WHERE B.id IS NULL` or `NOT EXISTS (SELECT 1 FROM B WHERE B.id = A.id)`.'],
      ['Why can `NOT IN` behave unexpectedly with NULLs?', 'If the subquery returns even one NULL value, `x NOT IN (1, 2, NULL)` evaluates to UNKNOWN for every row, returning zero results. Prefer `NOT EXISTS`.'],
      ['Difference between `UNION` and `UNION ALL`?', 'UNION removes duplicate rows (requires extra sort/hash overhead). UNION ALL preserves all rows and executes much faster when duplicates are fine or impossible.'],
      ['What does `COALESCE(a, b, 0)` do?', 'It returns the first non-NULL expression in the list — ideal for safe fallback values during calculations and reporting.']
    ],
    roles: ['Data Analyst', 'SQL Developer', 'Junior Data Engineer', 'BI Developer', 'Database Support Engineer']
  },

  'Advanced SQL': {
    useCases: [
      ['Complex Analytics', 'Rolling Averages, Running Totals & Retention', 'Use SQL window frames (`ROWS BETWEEN`), `LAG/LEAD`, and ranking functions to analyze trends without expensive self-joins.', 'Replaces messy multi-pass temp tables with one clean query.'],
      ['Pipeline Engineering', 'Idempotent MERGE & SCD Type 2 SQL Loads', 'Build reliable incremental upserts, effective-date tracking and deduplication layers natively inside SQL warehouses.', 'Eliminates duplicate rows during automated pipeline replays.'],
      ['Problem Solving', 'Gaps, Islands & Recursive Hierarchies', 'Solve consecutive-day streaks, sessionization, org-chart trees and bill-of-materials rollups cleanly using CTEs.', 'Directly targets senior SQL and DE technical interview rounds.'],
      ['Performance Tuning', 'Slashing Logical Reads & Execution Times', 'Read query execution plans, eliminate key lookups and refactor non-sargable predicates for predictable low-latency reporting.', 'Cuts warehouse compute costs while keeping SLAs fast.']
    ],
    comparison: {
      title: 'Window Functions vs GROUP BY Aggregations',
      leftName: 'Window Functions (`OVER (...)`)',
      rightName: 'GROUP BY Aggregation',
      rows: [
        ['Row count output', 'Preserves every original input row alongside metric', 'Collapses rows into one summary row per group'],
        ['Typical use', 'Rankings, running totals, MoM deltas, dedup', 'Totals per region, counts per category'],
        ['Ordering support', 'Built-in `ORDER BY` + frame bounds inside `OVER()`', 'No row-by-row order context inside aggregation'],
        ['Self-join replacement', 'Replaces slow self-joins with `LAG`/`LEAD`', 'Requires CTE/join to combine with detail rows'],
        ['Interview focus', 'Core differentiator in mid/senior DE screens', 'Baseline SQL skill']
      ],
      verdict: 'Use `GROUP BY` when you want compact summary rows. Use window functions whenever you need group-level context, ranking, previous/next row comparisons or deduplication without collapsing rows.'
    },
    codeSnippet: {
      title: 'Finding 3 consecutive purchase months + deduplication',
      lang: 'sql',
      code: `WITH monthly AS (
    SELECT DISTINCT customer_id, DATE_TRUNC('month', order_date) AS mth
    FROM orders
),
grp AS (
    SELECT
        customer_id,
        mth,
        -- Subtracting row number from month index isolates consecutive streaks
        (EXTRACT(YEAR FROM mth) * 12 + EXTRACT(MONTH FROM mth))
            - ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY mth) AS island_id
    FROM monthly
)
SELECT customer_id, COUNT(*) AS streak_months, MIN(mth) AS start_mth, MAX(mth) AS end_mth
FROM grp
GROUP BY customer_id, island_id
HAVING COUNT(*) >= 3;`,
      note: 'The classic gaps-and-islands trick (`value - ROW_NUMBER()`) solves consecutive logins, streaks and active subscriptions cleanly in one pass.'
    },
    schema: [['customer_id', 'INT', 'Entity partition key'], ['event_month', 'DATE', 'Truncated calendar period'], ['island_id', 'INT', 'Derived consecutive streak identifier'], ['prev_revenue', 'DECIMAL(12,2)', 'Prior period value via LAG()'], ['running_total', 'DECIMAL(14,2)', 'Cumulative frame sum']],
    extraProjects: [
      { title: 'SQL Interview Pattern Library (20 Solved Scenarios)', level: 'Intermediate', stack: 'Windows · Recursive CTEs · Gaps & Islands', flow: 'Problem brief → Brute query → Window refactor → Edge tests', challenge: 'Handling ties, NULLs and empty partitions cleanly in every pattern.', outcome: 'Documented portfolio repo covering top DE live-coding questions.' },
      { title: 'Execution Plan & Query Tuning Case Study', level: 'Production', stack: 'EXPLAIN ANALYZE · Indexes · Sargability · MERGE', flow: 'Slow baseline → Plan bottlenecks → Refactor/index → Benchmark', challenge: 'Proving improvements using real logical-read and runtime numbers.', outcome: 'Before/after tuning report with 3 real query optimizations.' }
    ],
    mistakes: [
      ['Confusing `ROW_NUMBER()`, `RANK()` and `DENSE_RANK()` on ties', 'ROW_NUMBER assigns unique 1,2,3; RANK skips (1,1,3); DENSE_RANK keeps tight (1,1,2).'],
      ['Forgetting default frame `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`', 'Use explicit `ROWS BETWEEN` when ties or rolling N-day windows matter.'],
      ['Writing correlated subqueries row-by-row instead of window/join sets', 'Set-based windows scale dramatically better than nested row lookups.'],
      ['Assuming `MERGE` is always free from concurrency edge cases', 'Validate matching keys are unique in the source staging table before running MERGE.'],
      ['Filtering window results inside `WHERE` instead of wrapping in a CTE', 'SQL forbids window functions directly in WHERE — filter in an outer query or `QUALIFY`.'],
      ['Ignoring covering indexes and implicit type conversions', 'Matching join/filter data types strictly prevents silent index-scan fallbacks.']
    ],
    interviewQas: [
      ['Compare `ROW_NUMBER()`, `RANK()` and `DENSE_RANK()`.', 'Given values (100, 100, 90): ROW_NUMBER returns (1,2,3); RANK returns (1,1,3) leaving a gap; DENSE_RANK returns (1,1,2) with no gap.'],
      ['How do you compute Month-over-Month (MoM) revenue growth?', 'Aggregate revenue by month in a CTE, apply `LAG(rev) OVER (ORDER BY mth)` for prior month, and compute `(rev - prev) * 100.0 / NULLIF(prev, 0)`.'],
      ['What is the difference between `ROWS` and `RANGE` in a window frame?', '`ROWS` counts exact physical rows relative to the current row; `RANGE` groups all peer rows sharing the same ORDER BY value together.'],
      ['How does a Recursive CTE work?', 'It pairs an anchor query (base level) with a recursive member joined via `UNION ALL` referencing the CTE itself, terminating when no new rows return.'],
      ['Why can `SELECT` inside `WHERE EXISTS` still be fast?', '`EXISTS` short-circuits immediately on the first matching row without materializing or deduplicating the full right-hand subquery.'],
      ['What causes an implicit conversion scan?', 'Comparing a VARCHAR column to an INT literal (or mismatched encodings) forces SQL to cast every row, disabling index seeks.']
    ],
    roles: ['Senior SQL Developer', 'Analytics Engineer', 'Data Engineer', 'BI Architect', 'Database Performance Engineer']
  },

  'Python for Data Engineering': {
    useCases: [
      ['API Extraction', 'Paginated REST API Data Collectors', 'Fetch external SaaS, payment or weather APIs with retries, exponential backoff, token refresh and rate-limit safety.', 'Automates ingestion from systems without native cloud connectors.'],
      ['Schema & Quality', 'Automated Pre-Load Validation Scripts', 'Verify required columns, data types, encoding and value ranges in Python before writing Parquet files to cloud lakes.', 'Blocks corrupt upstream drops right at the edge.'],
      ['Automation & Glue', 'Metadata Helpers, Alerts & File Utilities', 'Generate dynamic configs, send Slack/Teams webhook alerts, reconcile manifests and manage cloud SDK uploads cleanly.', 'Eliminates repetitive manual operations work.'],
      ['Testing & CI', 'Unit-Testing Pipeline Logic with `pytest`', 'Verify edge cases (empty inputs, NULLs, bad dates, API 429s) quickly on local machines before deploying to cloud clusters.', 'Catches logic bugs in seconds instead of expensive failed jobs.']
    ],
    comparison: {
      title: 'Python Scripting vs PySpark / SQL for Data Engineering',
      leftName: 'Python (`requests`, `pandas`, `pyarrow`)',
      rightName: 'PySpark / Cloud SQL',
      rows: [
        ['Best strength', 'APIs, orchestration glue, testing, file prep & small ETL', 'Distributed multi-GB/TB joins, windows & aggregations'],
        ['Library ecosystem', 'Vast (`requests`, `pydantic`, `boto3`, `azure-*`, `pytest`)', 'Optimized JVM/Photon analytical execution'],
        ['Scale ceiling', 'Single-machine RAM/CPU bounds', 'Scales horizontally across clusters'],
        ['Startup speed', 'Instant local execution (< 1 sec)', 'Cluster startup + DAG scheduling overhead'],
        ['Ideal role', 'Extract, validate, configure, test & automate', 'Heavy transformation & analytical serving']
      ],
      verdict: 'Strong Data Engineers combine Python for API extraction, config automation, validation and testing with SQL/PySpark for large-scale transformations.'
    },
    codeSnippet: {
      title: 'Resilient paginated API fetcher with backoff & Parquet output',
      lang: 'python',
      code: `import os, time, requests
import pandas as pd

def fetch_orders(base_url: str, token: str) -> list[dict]:
    records, page = [], 1
    headers = {"Authorization": f"Bearer {token}"}
    while True:
        for attempt in range(3):
            resp = requests.get(base_url, headers=headers, params={"page": page}, timeout=15)
            if resp.status_code == 429:
                time.sleep(2 ** attempt)
                continue
            resp.raise_for_status()
            break
        batch = resp.json().get("items", [])
        if not batch:
            break
        records.extend(batch)
        page += 1
    return records

rows = fetch_orders(os.environ["API_URL"], os.environ["API_TOKEN"])
pd.DataFrame(rows).to_parquet("data/orders.parquet", index=False)`,
      note: 'Read tokens from environment variables, enforce HTTP timeouts, handle 429 rate limits and write typed Parquet instead of raw CSVs.'
    },
    schema: [['page_num', 'INT', 'Paginated API request cursor'], ['status_code', 'INT', 'HTTP response status for retry logic'], ['record_count', 'INT', 'Batch rows returned per API call'], ['schema_valid', 'BOOL', 'Pass/fail check before writing Parquet'], ['run_ts', 'ISO-8601', 'UTC extraction timestamp']],
    extraProjects: [
      { title: 'CSV/JSON Schema Validator & Quarantine CLI Tool', level: 'Intermediate', stack: 'Python · argparse · pydantic · logging · pytest', flow: 'Input files → Validate schema → Clean Parquet / Bad JSON log', challenge: 'Streaming large files line-by-line without exhausting local RAM.', outcome: 'Installable CLI tool passing 10+ automated pytest edge-case tests.' },
      { title: 'Cloud Storage Uploader & File Manifest Reconciler', level: 'Production', stack: 'Python · Azure SDK · Checksums · Logging · Env Vars', flow: 'Local batch → SHA-256 hash → Upload ADLS → Reconcile manifest', challenge: 'Ensuring retries never corrupt partially uploaded files.', outcome: 'Secret-free ingestion script with structured JSON logging.' }
    ],
    mistakes: [
      ['Hardcoding API keys or passwords inside `.py` source files', 'Load secrets strictly from environment variables, `.env` (gitignored) or Key Vault.'],
      ['Omitting `timeout=` on `requests.get()` calls in production', 'Hung network sockets freeze pipelines forever — always set explicit timeouts.'],
      ['Using bare `except: pass` that swallows real failures silently', 'Catch specific exceptions, log full context and re-raise unexpected errors.'],
      ['Loading multi-GB CSVs into Python lists or Pandas without chunking', 'Process large files via generators, `chunksize=` or hand off to PySpark/DuckDB.'],
      ['Using `print()` instead of structured `logging` in jobs', 'Use Python `logging` with levels (INFO/WARNING/ERROR) and timestamps.'],
      ['Skipping virtual environments and pinned `requirements.txt`', 'Isolate dependencies so code behaves identically locally and in CI/CD.']
    ],
    interviewQas: [
      ['Why use generators (`yield`) in Python data pipelines?', 'Generators yield one record/chunk at a time lazily, keeping memory usage constant even when processing files much larger than available RAM.'],
      ['How do you handle HTTP 429 or 5xx API errors safely?', 'Implement bounded retries with exponential backoff (respecting `Retry-After` headers) while failing fast on permanent 400/401/403 client errors.'],
      ['Why prefer Parquet over CSV when saving Python pipeline outputs?', 'Parquet stores data in compressed columns with embedded data types — preserving schemas, shrinking file sizes and speeding downstream Spark/SQL reads.'],
      ['What is the difference between mutable and immutable types?', 'Mutable objects (list, dict, set) change in place; immutable objects (tuple, str, int) cannot change — avoiding accidental side-effect bugs in function defaults.'],
      ['How do you test data pipelines locally using `pytest`?', 'Separate pure transform functions from I/O, pass tiny fixture DataFrames/JSONs into tests and assert expected rows, schemas and error branches.'],
      ['Why should you avoid `def f(x, items=[]):` in Python?', 'Default mutable arguments are evaluated once at function definition and shared across every call, causing subtle state leakage bugs.']
    ],
    roles: ['Python Data Engineer', 'ETL / API Engineer', 'Backend Data Engineer', 'Azure / Fabric DE', 'Automation Engineer']
  },

  'Data Warehousing': {
    useCases: [
      ['Executive BI', 'Single Source of Truth Company Scorecards', 'Integrate Sales, Finance, Inventory and Support into conformed Kimball star schemas so every department reports consistent totals.', 'Ends endless spreadsheet reconciliation meetings.'],
      ['Historical Trends', 'Tracking Changes Over Time with SCD Type 2', 'Preserve past customer tiers, product prices and store regions with exact effective dates for accurate year-over-year comparisons.', 'Keeps historical dashboards truthful even after business reorganizations.'],
      ['High-Speed Reporting', 'Pre-Shaped Facts & Surrogate Keys for BI', 'Optimize fact table grain and integer dimension keys so dashboards slice millions of records in sub-second latency.', 'Supports fast self-service exploration without straining OLTP apps.'],
      ['Data Governance', 'Clear Business Matrix & Metric Ownership', 'Document every business process, grain statement and shared conformed dimension in an enterprise Bus Matrix.', 'Guides clean warehouse expansion across new teams.']
    ],
    comparison: {
      title: 'Kimball Dimensional (Star Schema) vs Inmon (3NF EDW)',
      leftName: 'Kimball (Bottom-Up Star Schema)',
      rightName: 'Inmon (Top-Down 3NF EDW)',
      rows: [
        ['Design style', 'Subject-area star schemas & conformed dimensions', 'Normalized enterprise 3NF core feeding dependent marts'],
        ['Time to value', 'Fast — deliver first business mart quickly', 'Longer upfront enterprise modeling phase'],
        ['Query simplicity', 'Simple 1-hop joins optimized for BI tools', 'More joins required (typically feeds marts for BI)'],
        ['Redundancy', 'Controlled denormalization in dimensions', 'Strict minimal redundancy in core warehouse'],
        ['Best fit', 'Modern cloud warehouses, Fabric & agile BI teams', 'Strict regulated enterprises needing normalized master hub']
      ],
      verdict: 'Most cloud data teams blend both ideas pragmatically: normalized/conformed Silver entities in the Lakehouse feeding crisp Kimball star schemas in Gold for BI.'
    },
    codeSnippet: {
      title: 'Star schema DDL declaring grain & surrogate keys clearly',
      lang: 'sql',
      code: `-- Grain: One row per order line item
CREATE TABLE dw.fact_order_items (
    order_item_sk   BIGINT        NOT NULL,
    date_key        INT           NOT NULL,  -- FK -> dim_date (YYYYMMDD)
    customer_sk     BIGINT        NOT NULL,  -- FK -> dim_customer (SCD2)
    product_sk      BIGINT        NOT NULL,  -- FK -> dim_product (SCD2)
    quantity        INT           NOT NULL,
    unit_price      DECIMAL(12,2) NOT NULL,
    extended_amount DECIMAL(14,2) NOT NULL   -- quantity * unit_price
);`,
      note: 'Write the grain statement (`One row per ...`) at the very top of every fact table definition so everyone agrees on what metrics mean.'
    },
    schema: [['date_key', 'INT (FK)', 'YYYYMMDD integer calendar key'], ['customer_sk', 'BIGINT (FK)', 'Point-in-time SCD2 dimension key'], ['product_sk', 'BIGINT (FK)', 'Conformed product dimension key'], ['quantity', 'INT', 'Fully additive unit count'], ['extended_amount', 'DECIMAL(14,2)', 'Fully additive line-item revenue']],
    extraProjects: [
      { title: 'Retail Enterprise Bus Matrix & Multi-Fact Warehouse', level: 'Intermediate', stack: 'Kimball · Bus Matrix · Conformed Dims · SQL', flow: 'Business processes → Declare grain → Star schemas → Drill-across KPIs', challenge: 'Sharing `dim_date`, `dim_customer` and `dim_product` across Sales and Returns facts.', outcome: 'Complete dimensional blueprint + SQL DDL validated against 8 BI queries.' },
      { title: 'SCD Type 1, Type 2 & Late-Arriving Dimension Lab', level: 'Production', stack: 'SCD2 · Surrogate Keys · Unknown Member (-1)', flow: 'Fact arrives early → Assign -1 key → Dim arrives → Backfill SK', challenge: 'Preventing dropped facts when master dimension records arrive late.', outcome: 'Idempotent SQL load handling missing keys and historical edits cleanly.' }
    ],
    mistakes: [
      ['Building a fact table without declaring one clear grain first', 'Mixing order-header and line-item rows in one table doubles revenue totals!'],
      ['Joining facts directly on natural changing business keys', 'Use surrogate keys to insulate facts from source system changes and support SCD2.'],
      ['Dropping fact rows when a dimension lookup temporarily misses', 'Insert an Unknown member row (`sk = -1`) so financial totals remain intact.'],
      ['Summing semi-additive balances (like account balance) across time', 'Balances sum across customers, NOT across days — document additivity explicitly.'],
      ['Putting huge unnormalized text descriptions inside giant fact tables', 'Move descriptive attributes into dimensions to keep facts slim and fast.'],
      ['Creating disconnected duplicate `dim_date` tables per report', 'Build one conformed calendar dimension shared consistently across every fact.']
    ],
    interviewQas: [
      ['What is fact table grain and why is it the #1 modeling rule?', 'Grain defines exactly what one single row represents (e.g., one order line item per day). Mixing grains causes silent double-counting errors across sums and counts.'],
      ['Explain SCD Type 1 vs Type 2 vs Type 3.', 'Type 1 overwrites old values (no history). Type 2 inserts a new row with start/end dates & active flag (full history). Type 3 adds a `prev_value` column (limited 1-step history).'],
      ['Compare additive, semi-additive and non-additive facts.', 'Additive sums across all dims (sales). Semi-additive sums across some dims but not time (bank balance). Non-additive cannot be summed (unit price, ratios/percentages).'],
      ['What is a conformed dimension?', 'A shared dimension (like `dim_date` or `dim_customer`) holding identical keys and definitions across multiple fact tables, enabling accurate drill-across queries.'],
      ['Why use a surrogate integer key instead of a natural key?', 'Surrogate keys decouple warehouses from source system resets, enable multiple SCD Type 2 versions for one business ID, and compress tightly for fast joins.'],
      ['Compare fact tables vs dimension tables.', 'Facts are tall and narrow containing numeric measurements and foreign keys. Dimensions are shorter and wider containing descriptive text used for filtering and grouping.']
    ],
    roles: ['Data Warehouse Engineer', 'BI / Analytics Engineer', 'Dimensional Modeler', 'Azure / Fabric DE', 'Data Architect']
  },

  'Data Modelling': {
    useCases: [
      ['OLTP App Design', 'Normalized 3NF Transactional Schemas', 'Structure entities, primary keys, foreign keys and constraints cleanly so operational apps insert and update reliably with zero anomalies.', 'Eliminates update/delete corruption inside core business systems.'],
      ['Analytics Serving', 'Dimensional Star & Snowflake Schemas', 'Reshape complex normalized tables into intuitive facts and dimensions optimized for fast BI slicing and clear self-service analytics.', 'Makes SQL simpler and cuts Power BI/warehouse join errors.'],
      ['Data Quality', 'Preventing Fan-Out & Double-Counting Bugs', 'Identify 1:1, 1:N and M:N relationships early using bridge tables and explicit cardinality checks.', 'Stops inflated revenue or duplicate headcount reports before launch.'],
      ['Cross-Team Clarity', 'Business Glossary & Entity-Relationship Diagrams', 'Align product managers, analysts and engineers on canonical definitions of “active customer”, “order” and “shipment”.', 'Reduces rework during pipeline and dashboard development.']
    ],
    comparison: {
      title: 'Normalized 3NF (OLTP) vs Dimensional Star Schema (OLAP)',
      leftName: '3NF Normalized Model',
      rightName: 'Dimensional Star Schema',
      rows: [
        ['Primary goal', 'Write integrity & zero duplicate attributes', 'Read speed, simplicity & accurate BI aggregation'],
        ['Join depth', 'Many small tables, deeper multi-hop joins', 'Flat shallow joins around central fact tables'],
        ['Update anomaly risk', 'Eliminated — each fact lives in one place', 'Managed intentionally via controlled ETL/SCD loads'],
        ['Typical system', 'PostgreSQL, Azure SQL OLTP, ERP apps', 'Fabric Warehouse, Databricks Gold, Synapse'],
        ['Consumer', 'Application APIs & microservices', 'BI dashboards, analysts & executive reporting']
      ],
      verdict: 'Normalize (3NF) inside operational applications where fast safe writes matter; model dimensionally (Star Schema) inside analytics layers where fast, intuitive, accurate reads matter.'
    },
    codeSnippet: {
      title: 'Resolving a Many-to-Many relationship cleanly with a bridge table',
      lang: 'sql',
      code: `-- Avoid M:N fan-out between orders and promotional tags using a bridge table
CREATE TABLE dim_promotion (
    promo_sk   INT PRIMARY KEY,
    promo_code VARCHAR(30) UNIQUE NOT NULL
);

CREATE TABLE bridge_order_promo (
    order_sk   BIGINT NOT NULL,
    promo_sk   INT    NOT NULL,
    weight_pct DECIMAL(5,4) NOT NULL,  -- Sums to 1.0 per order to allocate credit safely
    PRIMARY KEY (order_sk, promo_sk)
);`,
      note: 'Adding a weighting factor inside M:N bridge tables prevents summing the full order value twice when two promotions apply to one order.'
    },
    schema: [['entity', 'STRING', 'Business concept (Order, Customer, Item)'], ['cardinality', 'STRING', '1:1, 1:N or M:N relationship rule'], ['primary_key', 'STRING', 'Unique row identifier'], ['grain', 'STRING', 'Exact level of detail per record'], ['model_layer', 'STRING', 'Conceptual, Logical or Physical']],
    extraProjects: [
      { title: 'E-Commerce OLTP 3NF ERD to OLAP Star Schema Refactor', level: 'Intermediate', stack: 'ERD · 3NF · Star Schema · Bridge Tables', flow: 'Glossary → 3NF tables → Star design → Fan-out check', challenge: 'Handling multi-tag orders without duplicating line-item revenue.', outcome: 'Side-by-side ERD diagrams + SQL verification proving exact totals.' },
      { title: 'Degenerate & Role-Playing Dimension Design Case Study', level: 'Production', stack: 'Role-Playing Dates · Degenerate Keys · Views', flow: 'Order/Ship/Cancel dates → Shared dim_date → Aliased views', challenge: 'Supporting three distinct date filters cleanly on one fact table.', outcome: 'Clean physical schema + BI-ready view layer with documented grain.' }
    ],
    mistakes: [
      ['Leaving Many-to-Many joins unresolved in BI or Gold layers', 'Introduce a bridge table (with allocation weights if summing money).'],
      ['Copying 3NF operational tables straight into analyst dashboards', 'Flatten normalized hierarchies into clean star-schema dimensions for usability.'],
      ['Overusing snowflake splits when a flat dimension is tiny', 'Flatten small lookups (`city`, `country`, `region`) into `dim_location` to cut joins.'],
      ['Skipping logical modeling and jumping straight to SQL CREATE TABLE', 'Validate business entities, grain and edge cases before writing DDL.'],
      ['Using free-text names as join keys across unrelated systems', 'Assign durable integer/GUID keys and validate referential integrity.'],
      ['Ignoring role-playing dates (order vs ship vs delivery)', 'Store separate FK date keys pointing to one conformed `dim_date` table.']
    ],
    interviewQas: [
      ['Explain 1NF, 2NF and 3NF briefly.', '1NF ensures atomic cell values and no repeating groups. 2NF removes partial dependencies on composite PKs. 3NF removes transitive dependencies between non-key attributes.'],
      ['What is a fan-out / chasm trap in data modeling?', 'When joining a 1:N table to another 1:N table (e.g., orders → payments AND orders → items), rows multiply artificially, causing SUM() queries to double-count metrics.'],
      ['What is a role-playing dimension?', 'A single physical dimension (most often `dim_date`) referenced multiple times by a fact table for different meanings — e.g., `order_date_key`, `ship_date_key`, `due_date_key`.'],
      ['What is a degenerate dimension?', 'A high-cardinality identifier (like `invoice_number` or `order_id`) kept directly inside the fact table without needing its own separate dimension table.'],
      ['When should you use a Snowflake schema instead of a Star schema?', 'Only when dimensions are genuinely huge and heavily duplicated or require strict governance across sub-hierarchies — otherwise Star schemas keep reads simpler and faster.'],
      ['Compare conceptual, logical and physical data models.', 'Conceptual shows high-level business entities. Logical adds attributes, keys and relationships independent of tech. Physical defines exact data types, indexes, partitions and storage engine choices.']
    ],
    roles: ['Data Modeler', 'Analytics Engineer', 'Data Architect', 'Data Warehouse Engineer', 'Data Engineer']
  },

  'Data Pipelines': {
    useCases: [
      ['Reliable Ingestion', 'Automated Source-to-Lake Daily Pipelines', 'Move operational SQL, API and file drops on predictable schedules with explicit watermarks, retry policies and audit logs.', 'Eliminates error-prone manual spreadsheet exports.'],
      ['Data Quality', 'Catching Bad Data Before Stakeholders Do', 'Enforce schema contracts, freshness SLAs, null checks and row-count gates between every stage of a pipeline.', 'Builds lasting trust in analytics and downstream ML models.'],
      ['Incident Recovery', 'Safe Replays & Historical Backfills', 'Design idempotent steps so operations teams can rerun a failed Tuesday batch cleanly without creating duplicate metrics.', 'Minimizes stress and MTTR during unexpected outages.'],
      ['Observability', 'End-to-End SLA Alerts & Runbooks', 'Emit structured run metrics (duration, rows, lag, status) to dashboards and on-call alerts with clear troubleshooting steps.', 'Shifts teams from reactive surprises to proactive monitoring.']
    ],
    comparison: {
      title: 'Batch Pipelines vs Streaming Pipelines',
      leftName: 'Batch Pipelines',
      rightName: 'Streaming Pipelines',
      rows: [
        ['Latency', 'Minutes to daily/hourly scheduled windows', 'Milliseconds to seconds continuous processing'],
        ['Complexity', 'Simpler retry, backfill & cost control', 'Harder state, out-of-order events & ops tuning'],
        ['Cost profile', 'Low — compute runs only during scheduled slice', 'Higher — continuous listeners/clusters running'],
        ['Best fit', 'Finance close, HR, daily BI & bulk migrations', 'Fraud detection, IoT alerts & live dashboards'],
        ['Key rule', 'Use watermarks + idempotent overwrites/MERGE', 'Use event-time windows + checkpoints + DLQ']
      ],
      verdict: 'Default to simple, reliable batch pipelines unless business value genuinely requires sub-minute latency — streaming adds real operational cost and complexity.'
    },
    codeSnippet: {
      title: 'Production pipeline contract checklist (YAML)',
      lang: 'yaml',
      code: `pipeline: orders_daily_ingest
owner: data-platform-team
schedule: "0 2 * * *"            # 02:00 UTC daily
sla_freshness_minutes: 90
source: erp.orders (incremental via updated_at)
idempotency: watermark_slice + delta_merge
quality_gates:
  - not_null: [order_id, customer_id, order_date]
  - unique: [order_id]
  - min_row_ratio_vs_7d_avg: 0.5
on_failure:
  retries: 3
  alert: "#data-ops-alerts"
  runbook: "docs/runbooks/orders_daily_ingest.md"`,
      note: 'Defining a concise YAML contract (owner, SLA, idempotency, gates, alert, runbook) separates hobby scripts from production data pipelines.'
    },
    schema: [['pipeline_name', 'STRING', 'Unique job identifier'], ['run_id', 'STRING', 'Execution instance trace ID'], ['sla_minutes', 'INT', 'Expected max completion time'], ['quality_status', 'STRING', 'PASS, WARN or QUARANTINE'], ['retry_count', 'INT', 'Automatic recovery attempts used']],
    extraProjects: [
      { title: 'SLA-Monitored End-to-End Batch Pipeline Contract', level: 'Intermediate', stack: 'Watermarks · Quality Gates · Logging · Runbook', flow: 'Source contract → Incremental pull → Gates → Alert/Audit', challenge: 'Detecting abnormally low row counts (e.g., 10% drop) even when jobs succeed.', outcome: 'Documented production pipeline with tested failure recovery playbook.' },
      { title: 'Dead-Letter Queue (DLQ) & Safe Backfill Engine', level: 'Production', stack: 'Idempotency · Quarantine · Date-Slice Replay', flow: 'Bad rows → Quarantine → Vendor fix → Re-ingest cleanly', challenge: 'Replaying corrected records without double-loading valid siblings.', outcome: 'Replayable ingestion template proven across 3 simulated incidents.' }
    ],
    mistakes: [
      ['Treating green job status as proof that data is accurate', 'Always add row-count, null-rate, uniqueness and freshness checks.'],
      ['Building pipelines with no idempotency — reruns duplicate totals', 'Use deterministic partition writes or MERGE keys on every target table.'],
      ['Choosing real-time streaming when hourly batch solves the business need', 'Match latency strictly to real business action speed to save cost.'],
      ['Leaving pipelines undocumented with zero owner or runbook', 'Attach owner, SLA, upstream contacts and replay steps right inside the repo.'],
      ['Silently skipping bad records with no quarantine or alert', 'Route malformed rows to DLQ/quarantine and surface count thresholds.'],
      ['Hardcoding absolute dates preventing backfills of past days', 'Parameterize `start_date` and `end_date` in every pipeline entrypoint.']
    ],
    interviewQas: [
      ['What makes a data pipeline “idempotent”?', 'Running the exact same pipeline multiple times for the same input window produces the exact same final state — zero duplicates and zero drifted totals.'],
      ['What are the 5 pillars of data observability?', 'Freshness, Volume, Schema, Distribution (nulls/ranges/anomalies) and Lineage.'],
      ['How do you handle a silent upstream schema change?', 'Enforce schema checks at boundaries, capture unexpected fields safely in Bronze/quarantine and alert owners before breaking Gold reporting.'],
      ['What is a backfill and how do you execute one safely?', 'Re-running historical time slices after a bug fix or new metric addition. Execute cleanly in bounded date chunks with idempotent target writes and throttled source concurrency.'],
      ['When would you choose event-driven orchestration vs cron schedules?', 'Use cron schedules for predictable batch windows; use event triggers when jobs should react immediately upon file arrival or upstream completion.'],
      ['What belongs inside a good pipeline runbook?', 'Owner contact, SLA impact, common failure causes, exact replay command, verification query and escalation path.']
    ],
    roles: ['Data Pipeline Engineer', 'Data Engineer', 'ETL Developer', 'Analytics Engineer', 'Cloud Data Engineer']
  },

  'Git and GitHub': {
    useCases: [
      ['Version Control', 'Safe Collaboration Across Notebooks & SQL', 'Track every change to PySpark scripts, ADF JSON, Fabric items and SQL models with clean history and instant rollback.', 'Stops “final_v2_REAL.sql” chaos across data teams.'],
      ['Code Review', 'Catching Pipeline Bugs via Pull Requests', 'Review schema changes, partition keys and secret hygiene collaboratively before merging into `main`.', 'Catches costly production bugs before code ever runs.'],
      ['Cloud Sync', 'Connecting Azure Data Factory, Databricks & Fabric', 'Sync cloud studios directly to feature branches so Dev work stays isolated from live production schedules.', 'Enables clean multi-developer workflows in the cloud.'],
      ['Portfolio Showcase', 'Building a Recruiter-Ready GitHub Profile', 'Publish well-structured data engineering projects with clear READMEs, architecture diagrams and `.gitignore` hygiene.', 'Gives hiring managers real proof of how you organize work.']
    ],
    comparison: {
      title: 'Merge vs Rebase & Short-Lived Branches vs Long Branches',
      leftName: 'Feature Branch + PR Merge',
      rightName: 'Rebase / Long-Lived Branches',
      rows: [
        ['History clarity', 'Preserves exact feature context & PR merge point', 'Linear history (rebase) — never rebase shared branches!'],
        ['Conflict risk', 'Low when branches stay small (1–2 days)', 'Painful drift when branches live for weeks'],
        ['Safety for beginners', 'Very safe — non-destructive history', 'Force-push mistakes can overwrite teammates’ commits'],
        ['Team convention', 'Standard for `main` with branch protection rules', 'Optional squash/rebase inside personal feature branches'],
        ['Best practice', 'Atomic commits + clear PR description + tests', 'Delete merged feature branches promptly']
      ],
      verdict: 'Keep feature branches short-lived, protect `main` with required Pull Request reviews and automated checks, and never force-push or rebase shared team branches.'
    },
    codeSnippet: {
      title: 'Daily Git workflow for a Data Engineering feature branch',
      lang: 'bash',
      code: `# 1. Start fresh from latest main
git checkout main && git pull origin main
git checkout -b feat/pyspark-orders-dedup

# 2. Check diff & stage intentional files only (never .env or data dumps!)
git status
git add src/orders_etl.py tests/test_orders_etl.py
git commit -m "Add window deduplication and null guard for orders ETL"

# 3. Push branch and open a Pull Request for review
git push -u origin feat/pyspark-orders-dedup`,
      note: 'Always run `git status` and review `git diff` before staging to make sure raw CSVs, notebooks outputs or `.env` secrets never sneak into Git.'
    },
    schema: [['branch', 'STRING', 'feat/*, fix/*, docs/* or protected main'], ['commit_msg', 'STRING', 'Clear imperative summary of change'], ['pr_review', 'STRING', 'Peer check on logic, schema & secrets'], ['.gitignore', 'FILE', 'Blocks .env, __pycache__, *.parquet, data/'], ['tag', 'STRING', 'Semantic release marker (e.g., v1.2.0)']],
    extraProjects: [
      { title: 'Clean Data Engineering Portfolio Repo Template', level: 'Beginner', stack: 'Git · GitHub · .gitignore · Branch Protection · README', flow: 'Init repo → Folder structure → Feature branch → PR merge', challenge: 'Keeping raw datasets and credentials strictly out of version history.', outcome: 'Recruiter-ready template repo with diagrams and reproducible instructions.' },
      { title: 'Merge Conflict Resolution & Cloud Tool Sync Drill', level: 'Intermediate', stack: 'Git Conflicts · ADF/Fabric Sync · Squash PR', flow: 'Parallel edits → Intentional conflict → Clean resolve → Test', challenge: 'Resolving JSON/notebook metadata conflicts cleanly without breaking syntax.', outcome: 'Verified team workflow guide covering pull, resolve and rollback.' }
    ],
    mistakes: [
      ['Committing `.env`, API keys or large CSV/Parquet files to Git', 'Add them to `.gitignore` immediately; rotate leaked secrets if ever pushed.'],
      ['Pushing unreviewed edits directly onto `main`', 'Enable branch protection requiring Pull Requests and passing CI checks.'],
      ['Using vague commit messages like “update” or “fix stuff”', 'Write clear imperative messages explaining *what* changed and *why*.'],
      ['Working on one branch for 3 weeks causing massive conflicts', 'Keep branches small, pull `main` often and merge focused PRs regularly.'],
      ['Running `git add .` blindly without checking `git status`', 'Inspect staged files so temporary logs and outputs stay untracked.'],
      ['Using `git reset --hard` or `push --force` on shared branches', 'Use `git revert` on shared branches to roll back safely without losing history.']
    ],
    interviewQas: [
      ['What is the difference between `git revert` and `git reset`?', '`git revert` creates a new safe commit undoing a prior change (ideal for shared branches). `git reset` moves branch history backward and can overwrite shared commits.'],
      ['How do you handle a secret accidentally committed to Git?', 'Assume it is compromised: rotate/revoke the secret immediately at the provider, remove it from code and scrub git history with `git filter-repo` if needed.'],
      ['Why use `.gitignore` in data engineering repos?', 'It prevents large binary datasets (`*.csv`, `*.parquet`), caches, virtual environments and sensitive `.env` credentials from bloating or leaking inside the repository.'],
      ['What happens when two developers edit the same SQL or ADF JSON file?', 'Git flags a merge conflict highlighting both versions (`<<<<<<<` vs `>>>>>>>`). Inspect carefully, keep the right combined logic, test it and commit the resolution.'],
      ['Explain `git fetch` vs `git pull`.', '`git fetch` downloads remote commits without altering your working copy so you can inspect safely. `git pull` runs `fetch` followed by `merge` (or `rebase`).'],
      ['What makes a great GitHub Pull Request description?', 'Clear summary of the change, linked issue/ticket, schema or downstream impact, tests/validation run and rollback notes if applicable.']
    ],
    roles: ['All Data Engineers', 'Analytics Engineer', 'Cloud / Platform DE', 'MLOps Engineer', 'BI Developer']
  },

  'CI/CD': {
    useCases: [
      ['Safe Releases', 'Automated Linting, SQL Checks & Unit Tests', 'Run `ruff`, `pytest` and SQL syntax checks on every Pull Request before code ever merges into `main`.', 'Stops broken scripts from reaching Dev or Prod pipelines.'],
      ['Secret Hygiene', 'Blocking Accidental Key Leaks Automatically', 'Scan every PR diff for hardcoded API keys, SAS tokens or passwords before allowing merges.', 'Protects cloud accounts from accidental exposure in repos.'],
      ['Multi-Env Deploy', 'Consistent Dev → Test → Prod Promotion', 'Package ARM templates, Databricks Asset Bundles or Python wheels once and deploy identically across environments.', 'Eliminates “worked in Dev, broke in Prod” drift.'],
      ['Fast Rollback', 'Versioned Artifacts & Gated Approvals', 'Tag every production release cleanly with manual approval gates and documented rollback triggers.', 'Keeps deployments calm, auditable and reversible.']
    ],
    comparison: {
      title: 'Continuous Integration (CI) vs Continuous Delivery/Deployment (CD)',
      leftName: 'CI (Automated Build & Verification)',
      rightName: 'CD (Automated Promotion)',
      rows: [
        ['When it runs', 'On every feature branch push & Pull Request', 'After merge to `main` or version tag release'],
        ['Core checks', 'Lint, format, unit tests (`pytest`), secret scan', 'Build artifact once, deploy Dev → Test → Prod'],
        ['Approval gates', 'Peer code review + green CI status check', 'Optional manual approval gate before Prod'],
        ['Output', 'Confidence score + immutable tested artifact', 'Updated cloud jobs, tables, templates or bundles'],
        ['Key rule', 'Fail fast on syntax, test or security errors', 'Never rebuild differently per environment']
      ],
      verdict: 'Strong data teams pair strict automated CI checks on every Pull Request with parameterized, approval-gated CD promotion across Dev, Test and Prod.'
    },
    codeSnippet: {
      title: 'GitHub Actions CI workflow for a Python/PySpark data repo',
      lang: 'yaml',
      code: `name: Data Pipeline CI
on:
  pull_request:
    branches: [main]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.11"
      - run: pip install -r requirements-dev.txt
      - run: ruff check src tests
      - run: pytest -v --tb=short`,
      note: 'Start small: automated lint + pytest on every Pull Request eliminates the majority of typos and broken refactors before adding complex CD steps.'
    },
    schema: [['stage', 'STRING', 'lint, test, secret-scan, package, deploy'], ['trigger', 'STRING', 'pull_request, push main or release tag'], ['environment', 'STRING', 'dev, staging or prod (parameterized)'], ['artifact', 'STRING', 'ARM template, wheel (.whl) or bundle'], ['approval_gate', 'BOOL', 'Manual reviewer sign-off before prod']],
    extraProjects: [
      { title: 'PR Quality Gate: Ruff + Pytest + Secret Scanner', level: 'Intermediate', stack: 'GitHub Actions · Ruff · Pytest · Gitleaks', flow: 'Open PR → Lint → Unit tests → Secret scan → Merge green', challenge: 'Caching dependencies so PR checks finish reliably in under 1 minute.', outcome: 'Working YAML workflow blocking broken or secret-leaking PRs.' },
      { title: 'Multi-Environment Dev → Prod Gated Release Pipeline', level: 'Production', stack: 'GitHub Environments · OIDC · Parameter Files · Approval', flow: 'Merge main → Auto-deploy Dev → Manual gate → Deploy Prod', challenge: 'Authenticating to cloud targets using short-lived OIDC instead of static keys.', outcome: 'Auditable release pipeline with environment-specific variable configs.' }
    ],
    mistakes: [
      ['Storing long-lived cloud passwords in CI variables instead of OIDC', 'Use federated OIDC / Managed Identity so CI tokens expire automatically.'],
      ['Skipping automated tests and running only manual notebook checks', 'Unit-test pure transformation functions cleanly inside CI on every PR.'],
      ['Editing production cloud resources manually after CD deploys', 'Keep Git as the single source of truth to prevent silent config drift.'],
      ['Rebuilding different code artifacts separately for Dev and Prod', 'Build once in CI, verify, and promote the identical artifact across stages.'],
      ['Ignoring secret-scanning tools on pull requests', 'Add Gitleaks or GitHub secret scanning to catch accidental token commits.'],
      ['Having no rollback step when a schema migration fails', 'Keep prior artifacts tagged and document safe forward-fix or revert steps.']
    ],
    interviewQas: [
      ['Why is CI/CD valuable for Data Engineering teams?', 'It catches syntax, logic, schema and secret issues automatically before deployment, eliminates manual studio errors and makes releases repeatable across Dev, Test and Prod.'],
      ['What is the difference between Continuous Delivery and Continuous Deployment?', 'Continuous Delivery keeps every verified change ready for production behind a manual release gate. Continuous Deployment pushes passing changes automatically straight to production.'],
      ['How do you avoid hardcoding Dev vs Prod values inside CI/CD?', 'Separate code from configuration using environment-specific YAML/JSON parameter files, GitHub Environments or cloud Key Vault references injected at deploy time.'],
      ['Why prefer OIDC federation over stored service-principal secrets?', 'OIDC issues short-lived scoped tokens per workflow run — eliminating static cloud credentials that can leak or expire unexpectedly.'],
      ['What checks belong in a data repo CI pipeline?', 'Code linting/formatting (`ruff`), SQL linting (`sqlfluff`), unit tests (`pytest`), dependency checks, secret scanning and artifact validation (e.g., `bundle validate`).'],
      ['How do you safely handle destructive database schema changes in CD?', 'Use additive, backward-compatible migrations first (add column → dual write → switch reads → drop old later) rather than breaking live jobs in one step.']
    ],
    roles: ['DataOps Engineer', 'Cloud Data Engineer', 'Platform Engineer', 'Databricks / Fabric DE', 'DevOps for Data']
  },

  'Linux Fundamentals': {
    useCases: [
      ['Log Diagnostics', 'Rapid Investigation of Pipeline & Job Logs', 'Slice multi-GB log files instantly using `grep`, `awk`, `cut`, `sort`, `uniq` and `tail` without opening crashing GUI editors.', 'Finds root-cause job failures in seconds over SSH.'],
      ['Server Operations', 'Managing Cloud VMs, SHIR & Docker Hosts', 'Navigate filesystems, inspect disk/RAM (`df`, `du`, `free`), monitor processes and verify network connectivity cleanly.', 'Essential for operating Linux-based Spark nodes and containers.'],
      ['Shell Automation', 'Safe Bash Scripts & Scheduled Cron Jobs', 'Automate archive cleanup, checksum checks, file transfers and structured log rotation reliably with strict error flags.', 'Eliminates repetitive manual terminal chores.'],
      ['Security Basics', 'File Permissions, SSH Keys & Env Variables', 'Protect credentials with `chmod 600`, manage `$PATH` and environment vars cleanly, and audit file ownership safely.', 'Prevents accidental exposure of keys or broken cron permissions.']
    ],
    comparison: {
      title: 'Essential Linux Text & File Tools for Data Engineers',
      leftName: 'Command / Tool',
      rightName: 'What Data Engineers Use It For',
      rows: [
        ['`grep -E` / `rg`', 'Search errors, run IDs or stack traces across huge logs'],
        ['`awk` & `cut`', 'Extract delimited CSV columns, sum metrics & filter rows fast'],
        ['`head` / `tail -f`', 'Inspect CSV headers quickly or stream live job logs'],
        ['`sort` | `uniq -c`', 'Count top error codes, duplicate keys or IP hits'],
        ['`find` + `xargs`', 'Locate stale temp files, check sizes & archive safely']
      ],
      verdict: 'Combining small single-purpose Linux tools with pipes (`|`) lets you inspect, count, filter and audit massive text files right inside any terminal or CI container.'
    },
    codeSnippet: {
      title: 'Safe Bash log-audit & old-file cleanup script',
      lang: 'bash',
      code: `#!/usr/bin/env bash
set -euo pipefail

LOG_DIR="/var/log/data_pipelines"
RETENTION_DAYS=14

# Count ERROR occurrences grouped by date/message prefix
echo "=== Top Pipeline Errors ==="
grep -h "ERROR" "$LOG_DIR"/*.log 2>/dev/null | cut -d' ' -f1,4- | sort | uniq -c | sort -nr | head -n 10

# Preview stale logs before deleting (dry-run first!)
echo "=== Files older than \${RETENTION_DAYS} days ==="
find "$LOG_DIR" -type f -name "*.log" -mtime +"$RETENTION_DAYS" -print`,
      note: 'Always start scripts with `set -euo pipefail` so errors, unset variables and broken pipes fail loudly instead of deleting the wrong folder.'
    },
    schema: [['mode', 'OCTAL', 'e.g., 600 for private keys, 755 for scripts'], ['exit_code', 'INT', '0 means success; non-zero flags failure'], ['stdout / stderr', 'STREAM', 'Normal output (1) vs error output (2)'], ['cron_expr', 'STRING', '5-field schedule (min hr dom mon dow)'], ['env_var', 'STRING', 'Runtime config/secret outside script code']],
    extraProjects: [
      { title: 'Streaming CSV Profiler & Error Counter in Pure Bash', level: 'Beginner', stack: 'grep · awk · cut · sort · uniq · pipes', flow: 'Raw CSV/logs → Header check → Null/dup counts → Report', challenge: 'Handling quoted commas safely and counting huge logs fast without Python.', outcome: 'Portable one-command profiling script working on any Linux container.' },
      { title: 'Production-Safe Log Rotation & Health Alert Script', level: 'Intermediate', stack: 'Bash · set -euo pipefail · find · cron · df', flow: 'Disk check → Gzip old logs → Prune expired → Write audit log', challenge: 'Testing safely with dry-run flags before enabling automated deletion.', outcome: 'Hardened shell script with documented cron schedule and log format.' }
    ],
    mistakes: [
      ['Running `rm -rf $DIR/` without checking if `$DIR` is empty', 'Always use `set -u`, quote variables (`"$DIR"`) and preview with `find -print` first.'],
      ['Setting `chmod 777` to “quickly fix” permission errors', 'Grant minimal access (`600` keys, `644` configs, `750`/`755` executable scripts).'],
      ['Leaving Bash variables unquoted with spaces in filenames', 'Double-quote expansions (`"$file"`) consistently to avoid word-splitting bugs.'],
      ['Assuming `cron` inherits your interactive terminal `$PATH`', 'Use full absolute paths (`/usr/bin/python3`) or declare `PATH` explicitly in crontab.'],
      ['Ignoring non-zero exit codes inside chained pipeline commands', 'Add `set -euo pipefail` so a failed upstream command stops the script safely.'],
      ['Reading 10 GB CSV files in `nano` or desktop Excel', 'Use `head`, `tail`, `less`, `grep` and `awk` to inspect huge files instantaneously.']
    ],
    interviewQas: [
      ['What does `set -euo pipefail` do in a Bash script?', '`-e` exits on command failure, `-u` errors on unset variables and `-o pipefail` makes a pipeline fail if any command inside it fails (not just the last one).'],
      ['Explain the numeric permission `chmod 640 file`.', 'Owner gets Read+Write (4+2=6), Group gets Read (4), Others get none (0). Never use 777 for scripts or secrets.'],
      ['How do you check disk space and top folder sizes on Linux?', '`df -h` shows mounted filesystem usage; `du -sh * | sort -h` finds which subdirectories are consuming the most space.'],
      ['What is the difference between `>` and `>>` and `2>&1`?', '`>` overwrites stdout to a file; `>>` appends stdout; `2>&1` redirects stderr (fd 2) into stdout (fd 1) so logs capture both cleanly.'],
      ['How do you check if a port or API endpoint is reachable from a Linux container?', 'Use `curl -i https://...` for HTTP checks, `nc -zv host port` (or `ss -tulpn`) for socket checks and `dig`/`nslookup` for DNS.'],
      ['Why do scripts sometimes work manually in SSH but fail inside `cron`?', '`cron` runs with a minimal environment (`PATH`, working directory, missing env vars). Use absolute paths and load required configs explicitly inside the script.']
    ],
    roles: ['All Data Engineers', 'Cloud / Platform DE', 'DataOps Engineer', 'DevOps Engineer', 'Spark Cluster Admin']
  }
};
