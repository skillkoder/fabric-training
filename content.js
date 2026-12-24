export const categories = {
  'Azure Data Engineering': [
    'Azure Data Engineering',
    'Azure Data Factory',
    'Azure Data Lake Storage',
    'Azure Synapse Analytics',
    'Azure Databricks',
    'Azure SQL Database'
  ],
  'Microsoft Fabric Data Engineering': [
    'Microsoft Fabric Fundamentals',
    'Microsoft Fabric Data Engineering',
    'Microsoft Fabric Data Factory',
    'Fabric Lakehouse',
    'Fabric Data Warehouse',
    'OneLake',
    'Fabric Data Pipelines',
    'Real-Time Intelligence',
    'DP-700 Certification Preparation'
  ],
  'Big Data Engineering': [
    'Apache Spark',
    'PySpark',
    'Databricks',
    'Delta Lake',
    'Medallion Architecture',
    'Lakehouse Architecture',
    'ETL and ELT',
    'Distributed Data Processing'
  ],
  'Core Data Engineering': [
    'SQL',
    'Advanced SQL',
    'Python for Data Engineering',
    'Data Warehousing',
    'Data Modelling',
    'Data Pipelines',
    'Git and GitHub',
    'CI/CD',
    'Linux Fundamentals'
  ]
};

export const slugs = {
  'Azure Data Engineering': 'azure-data-engineer-training-in-hyderabad',
  'Azure Data Factory': 'azure-data-factory-training-in-hyderabad',
  'Azure Data Lake Storage': 'azure-data-lake-storage-training',
  'Azure Synapse Analytics': 'azure-synapse-analytics-training',
  'Azure Databricks': 'azure-databricks-training-in-hyderabad',
  'Azure SQL Database': 'azure-sql-database-training',
  'Microsoft Fabric Fundamentals': 'microsoft-fabric-fundamentals-training',
  'Microsoft Fabric Data Engineering': 'microsoft-fabric-data-engineering-training-in-hyderabad',
  'Microsoft Fabric Data Factory': 'microsoft-fabric-data-factory-training',
  'Fabric Lakehouse': 'microsoft-fabric-lakehouse-training',
  'Fabric Data Warehouse': 'microsoft-fabric-data-warehouse-training',
  'OneLake': 'onelake-training',
  'Fabric Data Pipelines': 'fabric-data-pipelines',
  'Real-Time Intelligence': 'fabric-real-time-intelligence-training',
  'DP-700 Certification Preparation': 'dp-700-training-in-hyderabad',
  'Apache Spark': 'apache-spark-training-in-hyderabad',
  'PySpark': 'pyspark-training-in-hyderabad',
  'Databricks': 'databricks-training',
  'Delta Lake': 'delta-lake-training',
  'Medallion Architecture': 'medallion-architecture-training',
  'Lakehouse Architecture': 'lakehouse-architecture-training',
  'ETL and ELT': 'etl-elt-training',
  'Distributed Data Processing': 'distributed-data-processing-training',
  'SQL': 'sql-training-in-hyderabad',
  'Advanced SQL': 'advanced-sql-training',
  'Python for Data Engineering': 'python-for-data-engineering-training-in-hyderabad',
  'Data Warehousing': 'data-warehousing-training',
  'Data Modelling': 'data-modelling-training',
  'Data Pipelines': 'data-pipelines-training',
  'Git and GitHub': 'git-github-training',
  'CI/CD': 'cicd-training',
  'Linux Fundamentals': 'linux-fundamentals-training'
};

export const localSlugs = Object.fromEntries(
  Object.entries(slugs).map(([name, slug]) => [name, slug.endsWith('-in-hyderabad') ? slug : `${slug}-in-hyderabad`])
);

export const onlineSlugs = Object.fromEntries(
  Object.entries(localSlugs).map(([name, slug]) => [name, slug.replace(/-in-hyderabad$/, '-online')])
);

export const pageLinks = [
  ['About us', 'about-us'],
  ['All courses', 'all-courses'],
  ['Contact', 'contact'],
  ['Free demo', 'free-demo'],
  ['Free workshop', 'free-workshop'],
  ['Free resources', 'free-resources'],
  ['Student reviews', 'student-reviews'],
  ['Projects', 'projects'],
  ['Trainers', 'trainers'],
  ['FAQ', 'faq'],
  ['Careers', 'careers'],
  ['Azure Data Engineer Training in Hyderabad', 'azure-data-engineer-training-in-hyderabad'],
  ['Microsoft Fabric training', 'microsoft-fabric-training-in-hyderabad'],
  ['Microsoft Fabric learning path', 'microsoft-fabric-learning-path'],
  ['Microsoft Fabric certifications', 'microsoft-fabric-certifications'],
  ['Data Engineering training', 'data-engineering-training-in-hyderabad'],
  ['Azure Data Engineer roadmap', 'azure-data-engineer-roadmap'],
  ['Microsoft Fabric roadmap', 'microsoft-fabric-roadmap'],
  ['Azure Data Engineer salary', 'azure-data-engineer-salary'],
  ['Azure Data Engineer jobs', 'azure-data-engineer-jobs'],
  ['Data Engineering projects', 'data-engineering-projects'],
  ['Azure Data Engineer interview questions', 'azure-data-engineer-interview-questions'],
  ['Microsoft Fabric interview questions', 'microsoft-fabric-interview-questions'],
  ['Data Engineering interview questions', 'data-engineering-interview-questions']
];

const titles = [
  'What Is Microsoft Fabric?',
  'Azure Data Engineer Roadmap',
  'Microsoft Fabric vs Azure Data Engineering',
  'Microsoft Fabric Data Engineering Explained',
  'Azure Data Factory: A Practical Guide',
  'What Is a Fabric Lakehouse?',
  'Microsoft Fabric DP-700 Certification Guide',
  'PySpark for Beginners',
  'Azure Databricks Architecture',
  'Data Engineering Projects: From Ingestion to Insight',
  'Azure Data Engineer Interview Questions',
  'Microsoft Fabric Interview Questions',
  'Data Engineer Careers and Salary Factors',
  'ETL vs ELT Explained'
];

const intros = [
  'Microsoft Fabric is a SaaS analytics platform that brings data movement, engineering, warehousing, real-time analytics, data science and Power BI into a shared environment. Its workloads use a common foundation and can work over data in OneLake.',
  'A data engineering career grows through fundamentals, reliable pipelines and operational judgment. A sensible roadmap builds SQL and Python first, then distributed processing, cloud services and production practices.',
  'Azure data services and Microsoft Fabric solve overlapping analytics problems, but they package and operate capabilities differently. Choosing between them depends on control, existing architecture, skills and workload needs.',
  'Fabric data engineering centers on ingesting, transforming and organizing data for analytics. Engineers combine pipelines, notebooks, lakehouses, Spark and platform security to produce dependable datasets.',
  'Azure Data Factory is a cloud data integration service for orchestrating movement and transformation across sources. A pipeline coordinates activities; linked services describe connections, and datasets identify data structures.',
  'A Fabric lakehouse combines file-based storage with table-oriented analytics workflows. It is useful when teams want Spark engineering and SQL access over shared data in OneLake.',
  'DP-700 is Microsoft’s Fabric Data Engineer Associate exam. Its current objectives emphasize implementing and managing an analytics solution, ingesting and transforming data, and monitoring and optimizing the solution.',
  'PySpark is the Python API for Apache Spark. It lets data engineers express distributed transformations with familiar Python while Spark executes work across a cluster.',
  'Azure Databricks combines managed Spark with collaborative engineering workflows. A typical architecture separates storage from compute and uses governed data, scalable jobs and monitoring.',
  'Projects make engineering skills visible when they explain the source, design decisions, data quality checks and operational tradeoffs. A useful portfolio shows reproducibility, not just screenshots.',
  'Interview preparation works best when you can explain tradeoffs and debug a concrete pipeline. Review data modeling, SQL, orchestration, Spark and cloud security together.',
  'Fabric interviews commonly explore OneLake, lakehouse and warehouse choices, notebooks, pipelines, semantic models, security and capacity-aware operations.',
  'Data engineering compensation varies by location, experience, industry, responsibilities and interview performance. Compare current local listings and role scope instead of relying on a single headline figure.',
  'ETL transforms data before loading it into a destination; ELT loads data first and transforms it within the target platform. Neither pattern is universally better.'
];

const details = [
  ['Shared analytics foundation','Fabric workspaces group items such as pipelines, notebooks, warehouses and semantic models. OneLake provides a tenant-wide logical data lake, while shortcuts can reference data without copying it.','Start by identifying which workload owns each step. Data Factory supports orchestration and movement; notebooks and Spark support code-first transformation; warehouses provide SQL-centric analytics; Power BI builds reporting experiences.'],
  ['Build durable foundations','Practice joins, aggregations, window functions, data types and query plans in SQL. Learn Python for APIs, file processing, testing and automation. Add Git, command-line basics and data modeling early.','Move into batch and streaming concepts, then a cloud platform. Build ingestion, incremental processing, schema handling, quality checks, orchestration, access control, monitoring and cost awareness.'],
  ['Compare operating models','Azure offers independently selectable services and detailed infrastructure choices. Fabric offers an integrated SaaS experience with shared workspace and capacity concepts. Existing commitments and governance influence fit.','Prototype representative workloads and compare data access, networking, security, lifecycle, performance, team skills and total operating effort. Many organizations use both, so integration design matters.'],
  ['Design a maintainable lakehouse','Land source data with explicit naming and retention rules. Separate raw, validated and consumption-ready data so that each stage has clear quality guarantees and ownership.','Use incremental processing where appropriate, make transformations repeatable, handle late or malformed records, and document contracts. Validate row counts and business rules before exposing curated tables.'],
  ['Model the pipeline clearly','Organize pipelines into reusable activities with parameters, dependencies and failure paths. Use managed identity or another least-privilege approach where supported.','Include retries, alerts, secure secret handling, source watermarks and idempotent writes. Test a small slice, inspect run history and document how to replay a failed interval.'],
  ['Understand tables and files','Files are useful for flexible engineering and open formats; managed tables add metadata and query conveniences. A lakehouse can expose tables for SQL analytics alongside notebook workflows.','Plan partitioning based on actual query patterns, avoid excessive small files and define ownership for schema evolution. A lakehouse is not automatically a replacement for every warehouse workload.'],
  ['Study the published objectives','Microsoft describes a Fabric Data Engineer as responsible for ingesting and transforming data, securing and managing an analytics solution, and monitoring and optimizing it. SQL, PySpark and KQL are relevant skills.','Use the official DP-700 study guide as the source of truth for exam domains and revisions. Build a practice plan around hands-on tasks, then revisit the guide before scheduling an exam.'],
  ['Think in distributed transformations','A Spark DataFrame represents distributed tabular data. Transformations are generally lazy, and actions trigger execution. This allows the engine to plan work before running it.','Learn filtering, selecting, joining, grouping and window operations. Avoid collecting large datasets to the driver, inspect execution plans and use built-in expressions before reaching for Python UDFs.'],
  ['Keep storage and compute in view','A workspace hosts engineering artifacts while cloud object storage holds data. Compute can scale separately from storage, which affects performance and cost.','A production design includes identity, network boundaries, catalog or governance, job orchestration, monitoring, recovery and development-to-production promotion. Confirm current platform features in official documentation.'],
  ['Make the project reviewable','A batch ingestion project can read versioned source files, validate schema, write incremental bronze and silver tables, and publish an aggregate for reporting.','Add a streaming or API source, late-arriving record handling, an orchestration schedule, quality tests and a short architecture note. Include setup steps and sample data so another person can reproduce it.'],
  ['Explain decisions, not memorized slogans','Prepare examples for incremental loading, slowly changing dimensions, partitioning, deduplication and late-arriving data. For each, state assumptions, tradeoffs and recovery behavior.','Practice writing SQL and debugging a pipeline with a failed dependency. Discuss retries, observability, permissions, data contracts and how you would estimate a change safely.'],
  ['Describe platform choices precisely','Be ready to compare a Fabric lakehouse and warehouse, explain OneLake shortcuts, and trace data from source through pipeline or notebook to a semantic model.','Expect scenario questions about incremental ingestion, workspace access, Spark performance and monitoring. Product interfaces evolve, so explain principles and verify current terminology.'],
  ['Evaluate role scope and location','Titles hide different responsibilities: some jobs center on SQL and modeling; others require Spark, cloud infrastructure or on-call ownership. Compare the actual skills and seniority in current local listings.','Track a range of recent job advertisements, required experience, benefits and location. Use official labor sources where available and avoid treating self-reported salary pages as guarantees.'],
  ['Choose based on the destination','ETL can reduce the volume entering a target and protect a constrained destination. ELT can exploit scalable target compute and preserve raw inputs for later transformation.','Consider privacy, latency, source limits, compute cost, governance, replay and skills. A hybrid pipeline may transform some fields before loading and perform analytical transforms afterward.']
];

const slugsBlog = [
  'what-is-microsoft-fabric',
  'azure-data-engineer-roadmap',
  'fabric-vs-azure-data-engineering',
  'fabric-data-engineering-explained',
  'azure-data-factory-guide',
  'fabric-lakehouse-explained',
  'dp-700-certification-guide',
  'pyspark-for-beginners',
  'azure-databricks-architecture',
  'data-engineering-projects',
  'azure-data-engineer-interview-questions',
  'fabric-interview-questions',
  'data-engineer-careers-salary',
  'etl-vs-elt-explained'
];

const articleCategories = [
  'Microsoft Fabric',
  'Career Guidance',
  'Microsoft Fabric',
  'Microsoft Fabric',
  'Azure',
  'Microsoft Fabric',
  'Certifications',
  'PySpark',
  'Databricks',
  'Data Engineering',
  'Career Guidance',
  'Microsoft Fabric',
  'Career Guidance',
  'Data Engineering'
];

export const articles = titles.map((title, i) => ({
  title,
  slug: slugsBlog[i],
  category: articleCategories[i],
  intro: intros[i],
  sections: [
    { title: details[i][0], body: details[i][1] },
    {
      title: i === 0 ? 'Choose the right workload' : i === 1 ? 'Build experience in stages' : i === 6 ? 'Prepare from official objectives' : 'A practical workflow',
      body: details[i][2]
    },
    {
      title: 'Common mistakes to avoid',
      body: 'Avoid designing from buzzwords alone. Write down data volume, latency, recovery, security and ownership requirements, then test the smallest representative workflow. Product features and exam objectives can change; verify version-sensitive details in the linked official documentation before using them in production or an exam plan.'
    }
  ],
  updated: '2026-12-14'
}));
