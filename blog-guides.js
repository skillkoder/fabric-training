// Expanded long-form technical guides for high-intent Data Engineering blog articles.
// Keyed by article slug from content.js.

export const expandedGuides = {
  'dp-700-certification-guide': {
    updated: '2026-12-24',
    leadCta: {
      eyebrow: 'FREE DP-700 PREP KIT',
      title: 'Download the DP-700 Exam Prep Checklist',
      copy: 'Track every domain topic, hands-on lab task and practice project in one simple checklist before you book the exam.',
      primary: ['/free-resources/', 'Unlock free checklist →'],
      secondary: ['/dp-700-training-in-hyderabad/', 'View DP-700 course']
    },
    sections: [
      {
        title: 'What the DP-700 exam actually tests',
        paragraphs: [
          'Microsoft Certified: Fabric Data Engineer Associate (DP-700) validates whether you can build, secure, operate and optimize data engineering solutions inside Microsoft Fabric. Unlike introductory cloud exams that focus on naming services, DP-700 leans heavily on practical engineering judgment: picking the right workload, shaping reliable Delta tables, handling incremental data, applying workspace governance and diagnosing performance issues.',
          'Before creating a study plan, always read the latest official DP-700 study guide on Microsoft Learn because exam weightings and feature names evolve over time. Treat the study guide as your checklist rather than relying on outdated screenshots or memorized dumps.'
        ],
        table: {
          headers: ['Exam domain', 'Core tools & concepts', 'What you should be able to do'],
          rows: [
            ['Implement & manage an analytics solution', 'Workspaces, OneLake, Git integration, deployment pipelines, roles, sensitivity labels', 'Organize dev/test/prod workspaces, configure least-privilege access and promote items cleanly'],
            ['Ingest & transform data', 'Data Factory pipelines, Dataflows Gen2, OneLake shortcuts, Notebooks (PySpark), T-SQL, Delta Lake, Eventstream & KQL', 'Choose batch vs streaming, implement incremental medallion loads and handle schema changes safely'],
            ['Monitor & optimize an analytics solution', 'Monitoring Hub, Spark UI, Delta maintenance, V-Order, partitioning, capacity metrics', 'Diagnose failed runs, fix skewed Spark joins, reduce small files and manage capacity consumption']
          ]
        }
      },
      {
        title: 'Core skills to build before you start exam prep',
        paragraphs: [
          'You do not need years of Azure experience to prepare for DP-700, but you should be comfortable with three foundational languages before diving into Fabric features:'
        ],
        bullets: [
          'SQL (T-SQL / Spark SQL): joins, CTEs, window functions (ROW_NUMBER, LAG, LEAD), aggregations, NULL handling and MERGE patterns for incremental updates.',
          'PySpark: reading CSV, JSON and Parquet with explicit schemas, filtering, joining, grouping, handling malformed rows, writing Delta tables and inspecting execution plans.',
          'KQL basics (Kusto Query Language): filtering time-series event data, summarizing windows and exploring streaming tables in Real-Time Intelligence scenarios.',
          'Data modeling fundamentals: fact vs dimension tables, grain, slowly changing dimensions (SCD Type 1 and Type 2) and medallion layer responsibilities (Bronze, Silver, Gold).'
        ]
      },
      {
        title: 'Choosing between Fabric Lakehouse, Warehouse and Eventhouse',
        paragraphs: [
          'A frequent exam and interview scenario asks which Fabric storage item fits a given workload. Comparing the options by team skill, data shape and latency makes the answer clear:'
        ],
        table: {
          headers: ['Item', 'Best fit', 'Primary languages', 'Key tradeoff'],
          rows: [
            ['Fabric Lakehouse', 'Unstructured + structured data, medallion engineering, Spark pipelines', 'PySpark, Spark SQL, read-only T-SQL endpoint', 'Very flexible for engineering; SQL endpoint is read-only for curated tables'],
            ['Fabric Data Warehouse', 'Relational dimensional modeling, multi-table T-SQL transformations', 'Full T-SQL (DDL + DML)', 'Great for SQL teams and transactions; not built for raw unstructured files'],
            ['Eventhouse (KQL DB)', 'High-frequency telemetry, logs, IoT and real-time event analytics', 'KQL (and subset of T-SQL)', 'Optimized for time-series streaming; not a general-purpose batch warehouse']
          ]
        }
      },
      {
        title: 'Practical PySpark + Delta pattern to master',
        paragraphs: [
          'In DP-700 tasks, incremental loading with safe reruns (idempotency) matters far more than simple full overwrites. Make sure you can read a raw landing batch, deduplicate records deterministically using a window function and merge into a Silver Delta table:'
        ],
        code: {
          lang: 'python',
          content: `from pyspark.sql import functions as F
from pyspark.sql.window import Window
from delta.tables import DeltaTable

raw_df = spark.read.parquet("Files/bronze/orders/2026-12-24/")

w = Window.partitionBy("order_id").orderBy(F.col("updated_at").desc())
clean_df = (
    raw_df
    .withColumn("rn", F.row_number().over(w))
    .filter("rn = 1")
    .drop("rn")
)

target = DeltaTable.forName(spark, "silver.orders")
(
    target.alias("t")
    .merge(clean_df.alias("s"), "t.order_id = s.order_id")
    .whenMatchedUpdateAll(condition="s.updated_at >= t.updated_at")
    .whenNotMatchedInsertAll()
    .execute()
)`
        }
      },
      {
        title: 'A realistic 6-week hands-on study plan',
        paragraphs: [
          'Instead of reading docs passively, tie every week to a small reproducible build inside a Fabric workspace:'
        ],
        bullets: [
          'Week 1 — Workspaces, OneLake & Governance: explore workspace roles, OneLake file vs table folders, shortcuts vs copy tradeoffs and Git integration concepts.',
          'Week 2 — Ingestion & Orchestration: build a parameterized Fabric Data Factory pipeline with Copy Activity, Lookup/ForEach, retries and watermark tracking.',
          'Week 3 — Lakehouse & PySpark: ingest Bronze files, clean/deduplicate into Silver Delta tables and publish Gold aggregates using notebooks.',
          'Week 4 — Warehouse & Modeling: model a star schema in Fabric Data Warehouse using T-SQL, load dimensions and facts, and compare Direct Lake concepts.',
          'Week 5 — Real-Time Intelligence & Security: practice an Eventstream flow, write basic KQL queries and review workspace/OneLake permissions.',
          'Week 6 — Monitoring, Optimization & Exam Review: inspect Spark job stages, fix small files with OPTIMIZE/VACUUM, check capacity usage and revisit weak domains from the official Microsoft Learn study guide.'
        ]
      },
      {
        title: 'Common mistakes that cost marks on DP-700',
        bullets: [
          'Skipping monitoring and optimization topics: many learners spend 80% of prep time building pipelines and neglect retries, Spark skew, V-Order, compaction and capacity limits.',
          'Confusing shortcuts with copies: remember shortcuts reference source data in place without duplicating storage, while copy moves bytes and incurs ingestion compute.',
          'Ignoring lifecycle management: know how Git integration works with branches/workspaces and what deployment pipelines do versus manual exports.',
          'Using outdated study notes: Microsoft updates Fabric rapidly, so verify every preview/GA feature and exam objective against Microsoft Learn right before your test date.'
        ]
      },
      {
        title: 'Next steps for structured DP-700 preparation',
        paragraphs: [
          'Combine official Microsoft Learn documentation with guided project practice. Explore our DP-700 Certification Preparation course (/dp-700-training-in-hyderabad/ or /dp-700-training-online/), compare it with the broader Microsoft Fabric Data Engineering path (/microsoft-fabric-data-engineering-training-in-hyderabad/), or join our free weekend live workshop (/free-workshop/) to walk through a real Fabric pipeline and ask exam questions live.'
        ]
      }
    ],
    faqs: [
      ['Is DP-700 harder than DP-600?', 'They focus on different roles. DP-700 centers on data engineering (ingestion, PySpark, pipelines, Delta, KQL, monitoring and optimization), while DP-600 focuses more on analytics engineering, Power BI and semantic models. Choose based on whether you enjoy building pipelines or analytical models.'],
      ['Do I need coding experience for DP-700?', 'Yes — practical comfort with SQL and PySpark is very important, plus basic familiarity with KQL for real-time scenarios.'],
      ['Where can I verify the latest DP-700 exam objectives?', 'Always check the official Microsoft Learn DP-700 certification page and study guide for current domains, languages and exam registration details.'],
      ['Does a course guarantee passing DP-700?', 'No. Structured training accelerates hands-on practice and clarifies tradeoffs, while exam outcomes depend on your own preparation and practice.']
    ]
  },

  'azure-data-engineer-roadmap': {
    updated: '2026-12-24',
    leadCta: {
      eyebrow: 'FOLLOW A CLEAR PATH',
      title: 'Join Our Free Weekend Data Engineering Workshop',
      copy: 'See how SQL, Python, Azure Data Factory, Databricks, PySpark and Microsoft Fabric fit together in one live 60-minute session.',
      primary: ['/free-workshop/', 'Reserve free workshop seat →'],
      secondary: ['/azure-data-engineer-training-in-hyderabad/', 'View Azure DE syllabus']
    },
    sections: [
      {
        title: 'Why most learners get stuck on the Azure Data Engineer roadmap',
        paragraphs: [
          'The biggest mistake aspiring Azure Data Engineers make is trying to memorize 15 cloud services in parallel before mastering core data fundamentals. Cloud interfaces change every quarter, while SQL logic, data modeling, incremental loading, distributed computing and debugging habits transfer across Azure, Microsoft Fabric, Databricks and any other platform.',
          'Think of the roadmap in five sequential stages. Finish a small working project at the end of each stage before moving to the next.'
        ]
      },
      {
        title: 'Stage 1: Durable fundamentals (SQL, Python & modeling)',
        paragraphs: [
          'Every technical interview for a data engineer role starts here — even for senior candidates. Strong foundations make Spark and cloud pipelines far easier to reason about.'
        ],
        bullets: [
          'SQL mastery: INNER/LEFT/FULL joins, GROUP BY/HAVING, CTEs, subqueries, window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD), date arithmetic, NULL edge cases and MERGE upserts.',
          'Python for data work: dicts/lists/comprehensions, reading CSV/JSON/Parquet, calling REST APIs with error handling, logging, virtual environments and writing reusable functions.',
          'Data modeling: star schema design (facts, dimensions, grain), surrogate keys and Slowly Changing Dimensions (SCD Type 1 & Type 2).',
          'Developer basics: Git branching/pull requests, basic Linux shell commands and understanding how CI/CD promotes code across dev/test/prod.'
        ]
      },
      {
        title: 'Stage 2: Core Azure cloud & storage architecture',
        paragraphs: [
          'Before building pipelines, learn how Azure organizes resources, protects credentials and stores large analytical datasets cleanly:'
        ],
        bullets: [
          'Azure hierarchy: subscriptions, resource groups, regions, RBAC roles and Microsoft Entra ID basics.',
          'Security essentials: Managed Identity and Azure Key Vault so pipelines never hard-code passwords or storage keys.',
          'Azure Data Lake Storage Gen2 (ADLS Gen2): hierarchical namespaces, container/folder conventions (raw/bronze, clean/silver, curated/gold), Parquet vs CSV/JSON and lifecycle rules.',
          'Azure SQL Database: relational source and serving layer patterns, indexing basics and transactional vs analytical workloads.'
        ]
      },
      {
        title: 'Stage 3: Data ingestion & orchestration (Azure Data Factory)',
        paragraphs: [
          'Azure Data Factory (ADF) is the orchestration backbone in many enterprise Azure environments. Focus on maintainable patterns instead of building one hardcoded pipeline per table:'
        ],
        bullets: [
          'Core building blocks: linked services, datasets, pipelines, activities and integration runtimes (Azure IR vs Self-Hosted IR).',
          'Metadata-driven design: store table lists and watermark columns in a control table and iterate with Lookup + ForEach + parameterized child pipelines.',
          'Incremental loading & recovery: track watermarks, design idempotent writes so rerunning a failed day never creates duplicates, and add retry/timeout rules.',
          'Monitoring: configure pipeline failure alerts, inspect run outputs and write short runbooks explaining how to replay a missed window.'
        ]
      },
      {
        title: 'Stage 4: Distributed processing (Databricks, PySpark & Delta Lake)',
        paragraphs: [
          'When datasets grow beyond single-machine memory or transformations need rich code logic, teams turn to Apache Spark via Azure Databricks (or Microsoft Fabric Notebooks). Learn how Spark executes work under the hood:'
        ],
        table: {
          headers: ['Topic', 'What to master', 'Practical check'],
          rows: [
            ['Spark core', 'Driver vs executors, lazy evaluation, jobs/stages/tasks, narrow vs wide transformations', 'Explain why .collect() on a large DataFrame causes out-of-memory failures'],
            ['PySpark transforms', 'Explicit schemas, joins, window deduplication, aggregations, built-in functions over Python UDFs', 'Clean malformed JSON rows and deduplicate records deterministically'],
            ['Delta Lake', 'ACID transactions, MERGE upserts, Time Travel, schema enforcement vs evolution, OPTIMIZE & VACUUM', 'Rerun the same input batch twice and verify zero duplicate target rows'],
            ['Performance tuning', 'Broadcast joins, partition pruning, handling data skew, repartition vs coalesce, small-files problem', 'Read a Spark execution plan and identify expensive shuffles']
          ]
        }
      },
      {
        title: 'Stage 5: Modern analytics serving, Microsoft Fabric & production readiness',
        paragraphs: [
          'Today, many Azure teams pair classic Azure services with Microsoft Fabric to unify engineering and analytics over OneLake. Knowing both — and how they integrate — makes your profile far more versatile:'
        ],
        bullets: [
          'Azure Synapse Analytics concepts: analytical SQL queries, external tables and warehouse serving patterns.',
          'Microsoft Fabric Data Engineering: OneLake, shortcuts, Lakehouse vs Warehouse, Fabric Data Factory, Notebooks and DP-700 preparation.',
          'Data quality & observability: automated checks for schema drift, row counts, null spikes, uniqueness and freshness between Bronze, Silver and Gold.',
          'Portfolio project: build one reproducible end-to-end project (source → ADF ingestion → ADLS/OneLake → Databricks/Fabric PySpark transform → curated Delta tables → monitoring & README).'
        ]
      },
      {
        title: 'How to turn this roadmap into interviews',
        paragraphs: [
          'Recruiters and hiring managers look for clear engineering decisions, not buzzword lists. For every project you share on GitHub or LinkedIn, include an architecture diagram, sample dataset, incremental load strategy, one failure/recovery scenario and a short note explaining why you chose Parquet/Delta or batch vs streaming.',
          'Review our free Data Engineering Interview Prep Pack (/free-resources/) or explore our guided Azure Data Engineering course (/azure-data-engineer-training-in-hyderabad/ or /azure-data-engineer-training-online/) for structured lab feedback.'
        ]
      }
    ],
    faqs: [
      ['Can a fresher become an Azure Data Engineer?', 'Yes. Freshers can start with SQL, Python and Git, then build hands-on ADF, ADLS Gen2 and Databricks/PySpark projects before applying for entry-level data engineer, ETL developer or junior cloud data roles.'],
      ['How long does it take to follow this roadmap?', 'Pace varies widely by background. SQL/ETL developers often progress faster into ADF and Spark, while complete beginners should give fundamentals dedicated practice before rushing into cloud orchestration.'],
      ['Should I learn Azure Data Engineering or Microsoft Fabric?', 'Start with shared fundamentals (SQL, Python, modeling, Spark, Delta). Classic Azure DE (ADF + ADLS + Databricks) remains widely deployed, while Fabric is growing rapidly for unified SaaS analytics — learning core patterns lets you work on both.'],
      ['What makes a portfolio project stand out?', 'Reproducibility, incremental loading, data quality checks, secret-safe design, clear documentation and an explanation of tradeoffs — not just a single happy-path screenshot.']
    ]
  },

  'fabric-vs-azure-data-engineering': {
    updated: '2026-12-24',
    leadCta: {
      eyebrow: 'COMPARE BOTH PLATFORMS LIVE',
      title: 'See Azure & Microsoft Fabric Side by Side',
      copy: 'Join our free weekend session to compare ADF vs Fabric Data Factory, ADLS Gen2 vs OneLake and Databricks vs Fabric Spark notebooks.',
      primary: ['/free-workshop/', 'Reserve free workshop seat →'],
      secondary: ['/microsoft-fabric-data-engineering-training-in-hyderabad/', 'Explore Fabric DE course']
    },
    sections: [
      {
        title: 'Two ways Microsoft packages modern data platforms',
        paragraphs: [
          'If you already work with Azure data services — or you are deciding what to learn next — comparing Microsoft Fabric with classic Azure Data Engineering can feel confusing. Both solve the same core problem: ingesting raw data, transforming it reliably, governing access and serving analytics.',
          'The real difference is the operating model. Classic Azure Data Engineering is modular (PaaS): you assemble separate services such as ADLS Gen2, Azure Data Factory, Azure Databricks and Synapse, managing networking, compute and billing individually. Microsoft Fabric is unified (SaaS): pipelines, data engineering notebooks, warehouses, real-time analytics and Power BI share one workspace experience, one logical storage layer (OneLake) and shared capacity.'
        ]
      },
      {
        title: 'Side-by-side service mapping',
        paragraphs: [
          'Use this mapping to translate skills you already know from Azure into Microsoft Fabric — and notice how closely the underlying engineering patterns match:'
        ],
        table: {
          headers: ['Capability', 'Classic Azure Data Engineering', 'Microsoft Fabric'],
          rows: [
            ['Storage foundation', 'Azure Data Lake Storage Gen2 (ADLS Gen2)', 'OneLake (tenant-wide logical lake + shortcuts)'],
            ['Ingestion & orchestration', 'Azure Data Factory (ADF)', 'Fabric Data Factory pipelines & Dataflows Gen2'],
            ['Spark & notebook engineering', 'Azure Databricks / Synapse Spark', 'Fabric Data Engineering Notebooks (Spark + PySpark)'],
            ['SQL data warehousing', 'Azure Synapse SQL / Azure SQL DB', 'Fabric Data Warehouse (T-SQL)'],
            ['Table format', 'Delta Lake / Parquet', 'Open Delta Parquet format across workloads'],
            ['Streaming / real-time', 'Azure Event Hubs + Stream Analytics / Databricks', 'Real-Time Intelligence (Eventstream + Eventhouse/KQL)'],
            ['BI & semantic serving', 'Power BI (connected separately)', 'Power BI & Direct Lake built into the same workspace'],
            ['Primary role certification', 'Azure data ecosystem skills + Databricks certs', 'Microsoft Fabric Data Engineer (DP-700)']
          ]
        }
      },
      {
        title: 'When classic Azure Data Engineering is the better fit',
        bullets: [
          'Your organization needs fine-grained infrastructure, custom networking (VNets, private endpoints, complex hub-and-spoke security) or specialized compute clusters.',
          'You already run heavy production pipelines in Azure Databricks (including Unity Catalog, ML workloads or multi-cloud governance across AWS/GCP).',
          'Teams prefer independent per-service cost scaling and strict separation between platform infrastructure teams and BI teams.'
        ]
      },
      {
        title: 'When Microsoft Fabric is the better fit',
        bullets: [
          'A team wants a single integrated environment covering ingestion, engineering, warehousing, real-time events and Power BI with minimal infrastructure wiring.',
          'Multiple analytics teams need to share governed Delta tables through OneLake shortcuts without copying data between silos.',
          'Your organization values unified workspace governance, Direct Lake reporting performance and consolidated SaaS capacity management.'
        ]
      },
      {
        title: 'How organizations use both together (hybrid architectures)',
        paragraphs: [
          'In practice, choosing Fabric rarely means ripping out existing Azure pipelines overnight. A very common hybrid pattern keeps heavy transformation or existing investments inside ADLS Gen2 and Azure Databricks while exposing curated Delta tables directly to Microsoft Fabric via OneLake shortcuts — avoiding duplicate storage and letting downstream teams build Lakehouse endpoints, Warehouse views or Direct Lake semantic models immediately.',
          'That means engineers who understand how storage formats (Delta/Parquet), identities, orchestration patterns and shortcuts connect both worlds are immediately useful in real projects.'
        ]
      },
      {
        title: 'Which one should you learn first for your career?',
        paragraphs: [
          'If you are new to cloud data engineering, start with portable fundamentals: SQL, Python, data modeling, ETL/ELT concepts, PySpark and Delta Lake. Once those click, learn either Azure Data Factory + Databricks or Microsoft Fabric Data Engineering deeply enough to build one complete end-to-end project.',
          'Because the underlying patterns transfer cleanly, adding the second platform takes weeks instead of months. Compare our Azure Data Engineering (/azure-data-engineer-training-in-hyderabad/) and Microsoft Fabric Data Engineering (/microsoft-fabric-data-engineering-training-in-hyderabad/) paths, or check our DP-700 study checklist (/free-resources/).'
        ]
      }
    ],
    faqs: [
      ['Does Microsoft Fabric replace Azure Data Factory and Databricks?', 'No. Existing ADF and Azure Databricks workloads continue to run widely, especially in complex enterprise and multi-cloud environments. Many organizations combine Azure engineering services with Fabric via OneLake shortcuts.'],
      ['If I know Azure Data Factory, is Fabric Data Factory easy to learn?', 'Yes. Pipeline concepts like copy activities, parameters, loops, watermarks, triggers and error handling carry over directly — you mainly adapt to Fabric connections, workspaces and OneLake destinations.'],
      ['Are Delta tables in Databricks compatible with Microsoft Fabric?', 'Yes — both use the open Delta Lake / Parquet format, which allows sharing tables across platforms via OneLake shortcuts when permissions and networking are configured properly.'],
      ['Which certification should a Fabric Data Engineer target?', 'DP-700 (Microsoft Certified: Fabric Data Engineer Associate) is the core engineering certification for Microsoft Fabric. Always confirm current exam domains on Microsoft Learn.']
    ]
  },

  'azure-data-factory-guide': {
    updated: '2026-12-24',
    leadCta: {
      eyebrow: 'PRACTICE REAL PIPELINES',
      title: 'Get the Complete ADF & Data Engineering Syllabus',
      copy: 'Review every Azure Data Factory topic — from linked services and metadata-driven pipelines to incremental loads and monitoring.',
      primary: ['/free-resources/', 'Download free syllabus →'],
      secondary: ['/azure-data-factory-training-in-hyderabad/', 'View ADF course']
    },
    sections: [
      {
        title: 'What Azure Data Factory (ADF) does in a data platform',
        paragraphs: [
          'Azure Data Factory is Microsoft’s managed cloud data integration and orchestration service. Think of it as the conductor of your data platform: it connects to source systems (SQL databases, REST APIs, SaaS apps, on-premises servers, cloud storage), moves data reliably into a lake or warehouse, triggers transformations in Databricks/SQL/Fabric and tracks every run.',
          'Strong ADF engineers do not build 50 separate copy pipelines for 50 tables. They design reusable, parameterized, secure and restartable workflows that operators can troubleshoot calmly when a source system fails at 3 AM.'
        ]
      },
      {
        title: 'The 5 core ADF building blocks explained clearly',
        table: {
          headers: ['Component', 'Role', 'Practical example'],
          rows: [
            ['Linked Service', 'Connection definition (like a connection string)', 'Connection to Azure SQL DB using Managed Identity or Key Vault secret'],
            ['Dataset', 'Named view pointing to specific data structure', 'Parameterized Parquet folder in ADLS Gen2 or a SQL table'],
            ['Activity', 'Single step inside a workflow', 'Copy Data, Lookup, ForEach, Web, Stored Procedure or Databricks Notebook'],
            ['Pipeline', 'Logical group of connected activities', 'Ingest → validate → run Databricks Bronze-to-Silver job → log status'],
            ['Integration Runtime (IR)', 'Compute + network bridge that executes work', 'Azure IR for cloud sources; Self-Hosted IR (SHIR) for on-premises servers']
          ]
        }
      },
      {
        title: 'How to design a metadata-driven incremental pipeline',
        paragraphs: [
          'The single most common interview and real-world pattern in ADF is ingesting dozens of operational tables incrementally using a control (metadata) table instead of duplicating pipelines. Here is the clean flow:'
        ],
        bullets: [
          'Step 1 — Control table: store schema_name, table_name, watermark_column (e.g. updated_at), last_watermark_value, target_folder and is_active flag in Azure SQL or a config file.',
          'Step 2 — Lookup activity: read all active rows from the control table.',
          'Step 3 — ForEach loop: iterate through each table (with controlled concurrency so you do not overload the source database).',
          'Step 4 — Fetch high watermark: query MAX(updated_at) from the source table for the current run.',
          'Step 5 — Parameterized Copy Activity: load only rows where updated_at > last_watermark_value AND updated_at <= new_watermark_value into a partitioned Bronze Parquet folder.',
          'Step 6 — Update watermark only after success: if the Copy fails, the watermark stays untouched so the next retry cleanly reloads the same window.'
        ]
      },
      {
        title: 'Dynamic expression example for date-partitioned lake paths',
        paragraphs: [
          'Instead of hard-coding folder paths or file names, use ADF dynamic expressions with pipeline parameters so the exact same pipeline works for daily runs and historical backfills:'
        ],
        code: {
          lang: 'text',
          content: `@concat(
  'bronze/',
  item().table_name,
  '/year=', formatDateTime(pipeline().parameters.runDate, 'yyyy'),
  '/month=', formatDateTime(pipeline().parameters.runDate, 'MM'),
  '/day=', formatDateTime(pipeline().parameters.runDate, 'dd')
)`
        }
      },
      {
        title: 'Security, triggers and production reliability checklist',
        bullets: [
          'Use Managed Identity + Azure Key Vault: never store plaintext SQL passwords, API tokens or storage account keys inside pipeline JSON or Git.',
          'Pick the right trigger: Schedule triggers for fixed intervals, Tumbling Window triggers when strict sequential backfills and retry windows matter, and Storage Event triggers when files arrive unpredictably.',
          'Configure retries & timeouts: transient network blips happen constantly — set sensible activity retry counts/intervals and timeouts so a stuck query cannot hang indefinitely.',
          'Plan idempotent reruns: writing to date-window folders (overwrite slice) or merging by primary key prevents duplicate rows during retries and backfills.',
          'Monitor & alert: integrate ADF diagnostics with Azure Monitor / Log Analytics and send alerts on pipeline failure with run ID, pipeline name and failing activity details.'
        ]
      },
      {
        title: 'Promoting ADF pipelines safely with Git & CI/CD',
        paragraphs: [
          'Connect your development Data Factory to Git (Azure DevOps or GitHub) so every change is reviewed via pull requests rather than edited directly in production. Use ARM templates / parameterized release pipelines to swap linked service URLs, Key Vault names and integration runtimes automatically when promoting from Dev to Test and Prod.'
        ]
      },
      {
        title: 'Build your first ADF project step by step',
        paragraphs: [
          'Start small: ingest 3 related SQL tables into ADLS Gen2 as Parquet using a parameterized pipeline, simulate a failure by breaking a column name, verify the watermark did not advance and document how to replay the failed date window. Ready for guided practice? Explore our Azure Data Factory course (/azure-data-factory-training-in-hyderabad/ or /azure-data-factory-training-online/) and the broader Azure Data Engineering path (/azure-data-engineer-training-in-hyderabad/).'
        ]
      }
    ],
    faqs: [
      ['Do I need coding skills for Azure Data Factory?', 'ADF offers a low-code visual canvas for orchestration and copy pipelines, though SQL knowledge, dynamic expressions and basic JSON understanding make you far more effective — especially when pairing ADF with Databricks or PySpark.'],
      ['When should I use a Tumbling Window trigger instead of a Schedule trigger?', 'Use a Tumbling Window trigger when you need contiguous, non-overlapping time slices with built-in backfill support, dependency chaining across past windows and automated retry policies per slice.'],
      ['What is the difference between Azure IR and Self-Hosted IR?', 'Azure Integration Runtime handles cloud-to-cloud movement and Managed VNet connectivity. Self-Hosted Integration Runtime runs on a machine inside your private/on-premises network to connect local sources securely without exposing inbound firewall ports.'],
      ['How does ADF compare to Microsoft Fabric Data Factory?', 'Both share core pipeline, copy, parameterization and orchestration concepts. ADF lives inside modular Azure subscriptions, while Fabric Data Factory sits inside unified Fabric workspaces over OneLake.']
    ]
  },

  'pyspark-for-beginners': {
    updated: '2026-12-24',
    leadCta: {
      eyebrow: 'PYSPARK INTERVIEW PREP',
      title: 'Download 38 Data Engineering Interview Questions',
      copy: 'Practice real PySpark, SQL, ADF, Databricks and Fabric scenario questions — including shuffles, skew, UDFs and Delta Lake.',
      primary: ['/free-resources/', 'Unlock free prep pack →'],
      secondary: ['/pyspark-training-in-hyderabad/', 'View PySpark course']
    },
    sections: [
      {
        title: 'Why PySpark matters for every modern data engineer',
        paragraphs: [
          'Pandas is great when a dataset comfortably fits in memory on a single laptop. Once tables reach tens of gigabytes — or daily incremental jobs must join, deduplicate and transform hundreds of millions of rows reliably — you need distributed processing. PySpark is the Python API for Apache Spark, giving you familiar Python syntax backed by a distributed engine used across Azure Databricks, Microsoft Fabric Notebooks and cloud lakehouses.'
        ]
      },
      {
        title: 'How Spark actually runs your code (Driver vs Executors)',
        paragraphs: [
          'Understanding three mental models immediately sets beginners apart in interviews:'
        ],
        bullets: [
          'Driver vs Executors: the Driver plans your job and coordinates tasks; Executors run the actual transformations on partitions of data in parallel.',
          'Lazy evaluation (transformations vs actions): calls like .filter(), .select(), .withColumn() and .join() only build a logical execution plan. Nothing executes until you call an action such as .count(), .show() or .write.save().',
          'Narrow vs Wide transformations: narrow steps (filter, select, map) keep data inside the same partition. Wide steps (groupBy, join, distinct, repartition) trigger a shuffle across the network — which is usually where slow jobs happen.'
        ]
      },
      {
        title: 'Your first clean PySpark transformation pipeline',
        paragraphs: [
          'Good PySpark code defines an explicit schema (avoiding slow, error-prone schema inference), filters early, uses built-in Spark SQL functions and writes partitioned Parquet or Delta outputs:'
        ],
        code: {
          lang: 'python',
          content: `from pyspark.sql import functions as F
from pyspark.sql.types import StructType, StructField, StringType, DoubleType, TimestampType

order_schema = StructType([
    StructField("order_id", StringType(), False),
    StructField("customer_id", StringType(), False),
    StructField("city", StringType(), True),
    StructField("amount", DoubleType(), True),
    StructField("order_ts", TimestampType(), True),
])

df = (
    spark.read
    .schema(order_schema)
    .option("mode", "PERMISSIVE")
    .csv("abfss://raw@storage.dfs.core.windows.net/orders/")
)

daily_revenue = (
    df.filter(F.col("amount").isNotNull() & (F.col("amount") > 0))
    .withColumn("order_date", F.to_date("order_ts"))
    .groupBy("order_date", "city")
    .agg(
        F.countDistinct("order_id").alias("total_orders"),
        F.round(F.sum("amount"), 2).alias("revenue")
    )
)

daily_revenue.write.mode("overwrite").partitionBy("order_date").parquet("abfss://curated@storage.dfs.core.windows.net/daily_revenue/")`
        }
      },
      {
        title: 'Essential PySpark functions to practice first',
        table: {
          headers: ['Skill area', 'Functions to know well', 'Common use case'],
          rows: [
            ['Filtering & cleaning', 'select, filter, withColumn, coalesce, when/otherwise, dropDuplicates', 'Remove bad rows, replace NULLs and standardize columns'],
            ['Joins', 'join (inner/left/left_anti/left_semi), broadcast', 'Combine facts with dimensions or find unmatched records (anti-join)'],
            ['Aggregations', 'groupBy, agg, sum, countDistinct, avg', 'Build Gold KPI summaries and reconciliation counts'],
            ['Windows', 'Window.partitionBy().orderBy(), row_number, lag, lead, sum().over()', 'Deduplicate latest records and compute running totals'],
            ['Dates & strings', 'to_date, to_timestamp, datediff, trim, lower, regexp_replace', 'Normalize messy source timestamps and text keys']
          ]
        }
      },
      {
        title: '5 beginner mistakes that slow PySpark jobs down',
        bullets: [
          'Calling .collect() or .toPandas() on huge DataFrames: pulling billions of rows onto the Driver causes instant out-of-memory crashes. Write results to storage or aggregate first.',
          'Writing Python UDFs when built-in Spark functions exist: Python UDFs break Spark’s Catalyst optimizer and force row-by-row serialization between the JVM and Python.',
          'Ignoring data skew: if one join key (like NULL or a giant default customer ID) holds 60% of rows, one executor stalls while all others sit idle. Filter NULLs, broadcast small dimension tables or enable Adaptive Query Execution (AQE).',
          'Creating thousands of tiny files: over-partitioning by high-cardinality columns (like user_id or timestamp) creates small-file overhead. Use coalesce() or Delta OPTIMIZE to right-size output files.',
          'Re-reading or re-computing without checking plans: run df.explain(True) before tuning blindly so you fix the real bottleneck.'
        ]
      },
      {
        title: 'How to practice PySpark without guesswork',
        paragraphs: [
          'Pick one medium-sized public CSV/JSON dataset and build a reproducible notebook: read with an explicit schema, catch malformed rows, deduplicate using a window function, join with a lookup table (test broadcast join), calculate monthly metrics and write Delta/Parquet output. Then run the exact same job twice and verify output counts stay identical.',
          'Explore our PySpark course (/pyspark-training-in-hyderabad/ or /pyspark-training-online/), Apache Spark foundations (/apache-spark-training-in-hyderabad/) and Azure Databricks training (/azure-databricks-training-in-hyderabad/) for guided labs and code reviews.'
        ]
      }
    ],
    faqs: [
      ['Should I learn SQL or PySpark first?', 'Learn SQL first. Window functions, joins, grouping and NULL logic are identical conceptually in Spark SQL and PySpark DataFrames — SQL makes PySpark click much faster.'],
      ['What is the difference between repartition() and coalesce()?', 'repartition(n) can increase or decrease partitions and triggers a full shuffle to balance data evenly. coalesce(n) only decreases partitions by combining existing ones on the same executors, avoiding a full shuffle when reducing output files.'],
      ['Do I need Java or Scala to learn PySpark?', 'No. Python and SQL cover almost all modern data engineering workloads in Databricks and Microsoft Fabric; basic awareness of Spark’s JVM execution model is enough to debug performance issues.'],
      ['Where is PySpark used in Microsoft Fabric and Azure?', 'PySpark powers Lakehouse notebooks in Microsoft Fabric (including DP-700 preparation) and Spark engineering jobs inside Azure Databricks and Azure Synapse Analytics.']
    ]
  }
};
