// Rich intros, checklists, tables and course recommendations for blog category pages and key info pages.

export const categoryMeta = {
  'azure': {
    title: 'Azure Data Engineering',
    intro: 'Learn how Microsoft Azure services work together to move, store, transform and govern cloud data. Use these guides alongside our Azure Data Factory, ADLS Gen2, Synapse, Azure SQL and Databricks courses.',
    checklist: [
      'Understand ADLS Gen2 hierarchical namespaces, folders and lifecycle rules',
      'Build parameterized, watermark-driven Azure Data Factory pipelines',
      'Use Managed Identity and Key Vault instead of hard-coded credentials',
      'Connect ADF ingestion with Databricks/PySpark and SQL serving layers'
    ],
    courses: ['Azure Data Engineering', 'Azure Data Factory', 'Azure Data Lake Storage', 'Azure Databricks', 'Azure Synapse Analytics', 'Azure SQL Database']
  },
  'microsoft-fabric': {
    title: 'Microsoft Fabric',
    intro: 'Practical guides covering Microsoft Fabric’s unified SaaS analytics architecture: OneLake, shortcuts, Lakehouses, Data Warehouses, Data Factory pipelines, PySpark notebooks and Direct Lake reporting.',
    checklist: [
      'Compare Lakehouse vs Warehouse vs Eventhouse workloads accurately',
      'Use OneLake shortcuts for zero-copy sharing across ADLS and workspaces',
      'Organize Bronze, Silver and Gold Delta tables inside medallion layers',
      'Manage workspaces cleanly with Git integration and DP-700 practices'
    ],
    courses: ['Microsoft Fabric Fundamentals', 'Microsoft Fabric Data Engineering', 'Fabric Lakehouse', 'Fabric Data Warehouse', 'OneLake', 'DP-700 Certification Preparation']
  },
  'data-engineering': {
    title: 'Core Data Engineering',
    intro: 'Master the tool-agnostic engineering habits that transfer across every cloud platform: SQL modeling, ETL vs ELT, incremental loads, idempotent writes, data quality assertions, CI/CD and reproducible projects.',
    checklist: [
      'Design clear Bronze/Silver/Gold data contracts before writing code',
      'Write repeatable, restartable pipelines that never duplicate rows on rerun',
      'Automate schema, NULL, uniqueness and row-count checks across layers',
      'Document architecture, tradeoffs and failure recovery for portfolio projects'
    ],
    courses: ['SQL', 'Advanced SQL', 'Python for Data Engineering', 'Data Warehousing', 'Data Modelling', 'Data Pipelines', 'ETL and ELT']
  },
  'databricks': {
    title: 'Databricks & Delta Lake',
    intro: 'Understand how managed Spark compute pairs with cloud object storage and Delta Lake to build reliable, scalable lakehouse platforms across Azure Databricks and enterprise teams.',
    checklist: [
      'Separate durable ADLS Gen2 storage from ephemeral Job cluster compute',
      'Apply ACID Delta MERGE upserts, schema enforcement and time travel',
      'Fix small-file overhead with OPTIMIZE compaction and VACUUM policies',
      'Centralize governance, access control and lineage with Unity Catalog concepts'
    ],
    courses: ['Azure Databricks', 'Databricks', 'Delta Lake', 'Medallion Architecture', 'Lakehouse Architecture']
  },
  'pyspark': {
    title: 'PySpark & Apache Spark',
    intro: 'Go from Pandas/SQL scripts to distributed data processing with Apache Spark and PySpark. Build clean DataFrame workflows, avoid shuffle bottlenecks and tune real production jobs using evidence.',
    checklist: [
      'Understand driver vs executors, lazy evaluation and wide vs narrow steps',
      'Read files with explicit schemas and handle malformed records safely',
      'Use built-in Spark SQL functions and window expressions over Python UDFs',
      'Diagnose data skew, broadcast joins, repartition vs coalesce and execution plans'
    ],
    courses: ['PySpark', 'Apache Spark', 'Distributed Data Processing', 'Databricks', 'Delta Lake']
  },
  'certifications': {
    title: 'Data Engineering Certifications',
    intro: 'Structured study plans and realistic checklists aligned with Microsoft Learn’s published certification objectives — focused on building real hands-on skill, not memorizing exam dumps.',
    checklist: [
      'Always verify current exam domains directly on Microsoft Learn',
      'Balance building pipelines with monitoring, security and optimization topics',
      'Practice hands-on labs for OneLake, PySpark, T-SQL, Delta and KQL basics',
      'Use our free DP-700 Exam Prep Checklist to track progress domain by domain'
    ],
    courses: ['DP-700 Certification Preparation', 'Microsoft Fabric Data Engineering', 'Azure Data Engineering', 'Fabric Lakehouse']
  },
  'career-guidance': {
    title: 'Career Guidance & Interviews',
    intro: 'Honest, practical guidance for students, SQL/ETL developers, analysts and working professionals planning a transition into Azure Data Engineering, Big Data or Microsoft Fabric roles.',
    checklist: [
      'Follow a sequential roadmap: SQL + Python → Cloud Storage → Pipelines → Spark → Projects',
      'Build 2 deeply documented end-to-end projects you can defend under questioning',
      'Prepare scenario-based answers for duplicates, skew, schema drift and recovery',
      'Compare real local job listings instead of relying on single headline salary numbers'
    ],
    courses: ['Azure Data Engineering', 'Microsoft Fabric Data Engineering', 'SQL', 'Python for Data Engineering', 'PySpark']
  }
};

export const infoSupplements = {
  'about-us': {
    eyebrow: 'ABOUT SKILLKODER · HYDERABAD',
    title: 'Practical training built for real data engineering work',
    paragraphs: [
      'SkillKoder focuses on structured, project-led technical training for learners in Hyderabad (Amberpet) and live online students across India. On this dedicated portal (fabric.skillkoder.in), every course, guide and study kit centers strictly on Data Engineering: Core Data Engineering, Big Data (Spark, PySpark, Delta Lake), Azure Data Engineering and Microsoft Fabric (including DP-700 preparation).',
      'Rather than rushing through tool screenshots or promising unrealistic job guarantees, our curriculum emphasizes clear mental models, repeatable incremental pipelines, data quality, security and honest operational tradeoffs.'
    ],
    table: {
      headers: ['Focus pillar', 'What learners practice'],
      rows: [
        ['Core foundations', 'SQL, Advanced SQL, Python, Git, Linux, CI/CD, Data Warehousing & Dimensional Modeling'],
        ['Big Data & Lakehouse', 'Apache Spark, PySpark, Databricks, Delta Lake, Medallion & Lakehouse Architecture'],
        ['Azure Data Engineering', 'ADF, ADLS Gen2, Azure Synapse Analytics, Azure Databricks & Azure SQL Database'],
        ['Microsoft Fabric DE', 'OneLake, Shortcuts, Fabric Data Factory, Lakehouse, Warehouse, Real-Time Intelligence & DP-700']
      ]
    }
  },
  'azure-data-engineer-roadmap': {
    eyebrow: 'SEQUENTIAL ROADMAP',
    title: '5 stages from beginner to interview-ready Azure Data Engineer',
    table: {
      headers: ['Stage', 'Focus skills', 'Milestone build'],
      rows: [
        ['01 · Foundations', 'SQL, Python, Git, Linux, Dimensional Modeling', 'Clean dataset + star-schema SQL model with validation queries'],
        ['02 · Azure Storage & Security', 'Subscriptions, RBAC, Key Vault, Managed Identity, ADLS Gen2', 'Organized Bronze/Silver/Gold container layout with least-privilege plan'],
        ['03 · Orchestration', 'Azure Data Factory, metadata-driven Copy, watermarks, triggers', 'Parameterized incremental pipeline handling reruns safely'],
        ['04 · Spark & Delta', 'Azure Databricks, PySpark, Spark SQL, Delta Lake, tuning', 'Deduplicated Bronze-to-Silver-to-Gold Delta notebook'],
        ['05 · Fabric & Operations', 'OneLake shortcuts, Fabric Lakehouse, monitoring, CI/CD, interviews', 'End-to-end documented project + DP-700 study checklist']
      ]
    }
  },
  'microsoft-fabric-roadmap': {
    eyebrow: 'FABRIC LEARNING SEQUENCE',
    title: 'Step-by-step Microsoft Fabric Data Engineering roadmap',
    paragraphs: [
      'Use this roadmap to plan your self-study or compare instructor-led options across our Microsoft Fabric training in Hyderabad hub (/microsoft-fabric-training-in-hyderabad/) and live online tracks (/microsoft-fabric-training-online/).'
    ],
    table: {
      headers: ['Step', 'Topic', 'Practical outcome'],
      rows: [
        ['01', 'Workspaces, Roles & Capacity', 'Organize Dev/Test/Prod workspaces and explain capacity concepts'],
        ['02', 'OneLake & Shortcuts', 'Reference ADLS/external Delta tables without duplicating storage'],
        ['03', 'Data Factory Pipelines & Dataflows Gen2', 'Orchestrate parameterized ingestion with retries and monitoring'],
        ['04', 'Lakehouse & PySpark Notebooks', 'Transform raw files into cleaned, ACID-safe Delta tables'],
        ['05', 'Fabric Warehouse & T-SQL', 'Build relational fact/dimension models for analytics consumers'],
        ['06', 'Real-Time Intelligence & DP-700', 'Practice Eventstream/KQL basics and review official exam domains']
      ]
    }
  },
  'microsoft-fabric-learning-path': {
    eyebrow: 'HOW COURSES CONNECT',
    title: 'Recommended Microsoft Fabric course order',
    paragraphs: [
      'This guide maps the logical order for learning Microsoft Fabric skills from scratch. If you want mentor-led classroom or live online batches with guided labs, visit our [Microsoft Fabric training in Hyderabad](/microsoft-fabric-training-in-hyderabad/) program hub (or [Microsoft Fabric online training](/microsoft-fabric-training-online/) for remote IST cohorts).'
    ],
    bullets: [
      'Start with [Microsoft Fabric Fundamentals](/microsoft-fabric-fundamentals-training-in-hyderabad/) if you are brand new to workspaces, capacities and OneLake.',
      'Add [SQL](/sql-training-in-hyderabad/) and [Python](/python-for-data-engineering-training-in-hyderabad/) fundamentals first if joins, window functions or DataFrames feel unfamiliar.',
      'Move into [Microsoft Fabric Data Engineering](/microsoft-fabric-data-engineering-training-in-hyderabad/), [Fabric Data Factory](/microsoft-fabric-data-factory-training-in-hyderabad/) and [Fabric Lakehouse](/microsoft-fabric-lakehouse-training-in-hyderabad/) for hands-on pipeline and medallion builds.',
      'Layer on [Fabric Data Warehouse](/microsoft-fabric-data-warehouse-training-in-hyderabad/), [Real-Time Intelligence](/fabric-real-time-intelligence-training-in-hyderabad/) and [OneLake](/onelake-training-in-hyderabad/) governance depending on your target project.',
      'Finish with [DP-700 Certification Preparation](/dp-700-training-in-hyderabad/) aligned with the latest Microsoft Learn study guide.'
    ]
  },
  'azure-data-engineer-interview-questions': {
    eyebrow: 'HIGH-FREQUENCY TOPICS',
    title: 'Core Azure DE interview question checklist',
    bullets: [
      'SQL: window functions (ROW_NUMBER, RANK, LAG/LEAD), deduplication, incremental MERGE and NULL behavior.',
      'ADF: linked services vs datasets, metadata-driven control tables, Self-Hosted IR vs Azure IR, tumbling window triggers and watermarks.',
      'ADLS Gen2: hierarchical namespace, Parquet vs CSV/JSON, partition design and POSIX ACLs.',
      'Databricks & PySpark: lazy evaluation, shuffles, data skew, broadcast joins, UDF overhead, repartition vs coalesce.',
      'Delta Lake: ACID transactions, time travel, schema evolution, OPTIMIZE compaction and VACUUM.',
      'Security & Ops: Managed Identity, Key Vault, Git CI/CD promotion, alerts and failed-run recovery.'
    ]
  },
  'microsoft-fabric-interview-questions': {
    eyebrow: 'FABRIC INTERVIEW PREP',
    title: 'Key Microsoft Fabric concepts interviewers test',
    bullets: [
      'Compare Lakehouse, Data Warehouse and Eventhouse (KQL DB) with realistic workload examples.',
      'Explain OneLake shortcuts vs physical copy (storage cost, freshness, governance, failure isolation).',
      'Describe Direct Lake mode vs Import vs DirectQuery for serving curated Gold tables.',
      'Explain workspace roles, OneLake access permissions, Git integration and deployment pipelines.',
      'Walk through diagnosing a slow Spark notebook or failed Fabric Data Factory pipeline run.'
    ]
  },
  'data-engineering-interview-questions': {
    eyebrow: 'FUNDAMENTALS CHECKLIST',
    title: 'Tool-agnostic engineering questions to master',
    bullets: [
      'How do you guarantee idempotency so rerunning a failed daily job never creates duplicate rows?',
      'What is the difference between ETL and ELT — and why do teams use hybrid EtLT patterns?',
      'How do you detect and handle schema drift (new column, dropped column, type change) safely?',
      'Explain SCD Type 1 vs Type 2 and how grain prevents double-counting in fact tables.',
      'What automated data quality checks belong between Bronze, Silver and Gold layers?'
    ]
  },
  'azure-data-engineer-jobs': {
    eyebrow: 'ROLE EXPECTATIONS',
    title: 'What recruiters look for in Azure Data Engineer profiles',
    table: {
      headers: ['Hiring signal', 'How to prove it'],
      rows: [
        ['Strong SQL & Python', 'Clean GitHub scripts + comfort solving window-function and API parsing tasks live'],
        ['Cloud pipeline reliability', 'ADF/Fabric pipelines using parameters, watermarks, retries and Key Vault/Managed Identity'],
        ['Big Data & Lakehouse', 'PySpark notebooks transforming Bronze → Silver → Gold Delta tables with skew awareness'],
        ['Clear engineering communication', 'Architecture diagram + concise README explaining tradeoffs and failure recovery']
      ]
    }
  },
  'azure-data-engineer-salary': {
    eyebrow: 'COMPENSATION DRIVERS',
    title: 'Comparing Data Engineering roles accurately',
    bullets: [
      'Match experience band and actual scope (SQL-only ETL vs Spark + cloud architecture + production ownership).',
      'Compare multiple live job listings in Hyderabad, Bengaluru, Pune, NCR or remote India instead of relying on one website estimate.',
      'Look beyond base pay: check learning budget, certification support, hybrid schedule, bonus structure and role growth.',
      'Deepening Spark optimization, cloud security, CI/CD and Fabric/Databricks interoperability consistently broadens higher-band opportunities.'
    ]
  },
  'data-engineering-training-in-hyderabad': {
    eyebrow: 'CHOOSE YOUR TRACK',
    title: 'Compare Data Engineering learning tracks in Hyderabad',
    table: {
      headers: ['Your background', 'Recommended starting track', 'Next specialization'],
      rows: [
        ['Complete beginner / fresher', 'SQL + Python for Data Engineering', 'Data Pipelines → Azure Data Engineering'],
        ['SQL / ETL / Database developer', 'Azure Data Factory + Data Modelling', 'Azure Databricks / PySpark → Fabric DE'],
        ['Python / Software engineer', 'Apache Spark + PySpark + Delta Lake', 'Azure Databricks & Lakehouse Architecture'],
        ['BI / Power BI analyst', 'SQL + Data Warehousing + Fabric Fundamentals', 'Microsoft Fabric Data Engineering & DP-700']
      ]
    }
  },
  'data-engineering-training-online': {
    eyebrow: 'REMOTE LEARNING PATH',
    title: 'Live online Data Engineering roadmap across India',
    table: {
      headers: ['Stage', 'Core courses included', 'Practical output'],
      rows: [
        ['Foundations', 'SQL, Advanced SQL, Python, Git, Linux', 'Clean GitHub repo with tested SQL & API scripts'],
        ['Pipelines & Modeling', 'Data Modelling, Data Warehousing, ETL/ELT, Data Pipelines', 'Star schema + incremental watermark blueprint'],
        ['Big Data & Lakehouse', 'Apache Spark, PySpark, Databricks, Delta Lake, Medallion', 'Deduplicated Bronze/Silver/Gold Delta pipeline'],
        ['Cloud & Fabric', 'Azure Data Engineering, ADF, ADLS, Microsoft Fabric, DP-700', 'End-to-end cloud & Fabric portfolio project']
      ]
    }
  },
  'microsoft-fabric-training-in-hyderabad': {
    eyebrow: 'FABRIC COURSE MATRIX',
    title: 'Which Microsoft Fabric course should you pick?',
    table: {
      headers: ['Course', 'Best for', 'Key tools covered'],
      rows: [
        ['Microsoft Fabric Fundamentals', 'First-time Fabric learners', 'Workspaces, capacities, OneLake, workload map'],
        ['Microsoft Fabric Data Engineering', 'Full engineering track', 'Lakehouse, PySpark, Delta MERGE, Git, monitoring'],
        ['Microsoft Fabric Data Factory', 'Low-code ingestion & ETL', 'Copy Activity, Dataflows Gen2, gateways, loops'],
        ['Fabric Lakehouse & OneLake', 'Storage & medallion architects', 'Files/Tables, shortcuts, V-Order, SQL endpoint'],
        ['Fabric Data Warehouse', 'SQL-first warehouse teams', 'T-SQL, COPY INTO, SCD2, RLS & cross-DB views'],
        ['Real-Time Intelligence', 'Streaming & KQL engineers', 'Eventstream, Eventhouse, KQL, Activator alerts'],
        ['DP-700 Certification Prep', 'Exam-ready candidates', 'All 3 official domains + mock scenarios']
      ]
    }
  },
  'microsoft-fabric-training-online': {
    eyebrow: 'FABRIC ONLINE TRACKS',
    title: 'Live online Microsoft Fabric engineering paths (IST)',
    table: {
      headers: ['Learning goal', 'Recommended sequence', 'Outcome'],
      rows: [
        ['New to Fabric', 'Fundamentals → Lakehouse → Data Factory', 'Navigate OneLake & build first ingestion workflow'],
        ['Fabric Data Engineer role', 'Fabric DE → Fabric Data Pipelines → Warehouse', 'End-to-end medallion project with Git & monitoring'],
        ['Streaming / IoT focus', 'Fabric DE → Real-Time Intelligence (KQL)', 'Eventstream → Eventhouse + Activator monitoring'],
        ['DP-700 certification', 'Fabric DE → Real-Time Intelligence → DP-700 Prep', 'Hands-on mastery mapped to Microsoft Learn domains']
      ]
    }
  }
};
