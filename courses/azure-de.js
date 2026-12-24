// Unique course profiles and 8-module syllabi for Azure Data Engineering (6 courses).
const m = (title, overview, topics, lab, outcome) => ({ title, overview, topics, lab, outcome });

export const azureDeCourses = {
  'Azure Data Engineering': {
    summary: 'Master the complete Azure Data Engineering stack by connecting SQL and Python foundations with ADLS Gen2 storage, Azure Data Factory orchestration, Azure Databricks PySpark transformations, Synapse analytics and Microsoft Fabric interoperability.',
    who: 'Fresh graduates with SQL/Python basics, SQL developers, ETL developers (SSIS/Informatica/Talend), database administrators and data analysts transitioning into cloud data engineering roles.',
    prereqs: 'Basic computer skills and comfort reading tabular data. Familiarity with SQL joins and basic Python helps you move faster; foundational modules review core patterns before cloud builds.',
    outcomes: [
      'Architect end-to-end Azure data platforms separating storage, ingestion, transformation and serving',
      'Build parameterized, incremental Azure Data Factory pipelines with Managed Identity security',
      'Process large datasets using Azure Databricks, PySpark DataFrames and Delta Lake medallion layers',
      'Monitor failures, optimize Spark/storage performance and integrate Azure lakes with Microsoft Fabric OneLake'
    ],
    projectTitle: 'End-to-End Azure & Fabric Data Platform',
    projectDesc: 'Ingest multi-table SQL and event data with Azure Data Factory into ADLS Gen2, transform through Bronze/Silver/Gold Delta tables in Azure Databricks, reconcile counts and expose curated datasets to SQL and Fabric.',
    projectSteps: [['SOURCE', 'SQL & APIs', 'Operational extracts'], ['INGEST', 'ADF + ADLS', 'Incremental Bronze'], ['TRANSFORM', 'Databricks', 'PySpark + Delta'], ['DELIVER', 'SQL / Fabric', 'Gold serving']],
    tools: 'Azure Data Factory · ADLS Gen2 · Azure Databricks · PySpark · Delta Lake · Azure Synapse Analytics · Azure SQL Database · Microsoft Fabric · Key Vault · Git',
    metaDescHyd: 'Azure Data Engineer training in Hyderabad with ADF, ADLS Gen2, Databricks, PySpark, Synapse & Microsoft Fabric. Review modules and book a free demo.',
    metaDescOnline: 'Live online Azure Data Engineer training across India: ADF, ADLS Gen2, Databricks, PySpark, Delta Lake & Fabric with projects. Review the full syllabus.',
    answer: 'Azure Data Engineering combines cloud storage, automated orchestration, distributed Spark transformation, security and monitoring into dependable pipelines.',
    related: ['Azure Data Factory', 'Azure Data Lake Storage', 'Azure Databricks', 'Microsoft Fabric Data Engineering'],
    extraFaqs: [
      ['Does this course cover both Azure and Microsoft Fabric?', 'Yes. Core modules teach ADF, ADLS Gen2, Synapse, Azure SQL and Databricks, followed by Microsoft Fabric specialization covering OneLake, Lakehouse, Fabric Data Factory and DP-700 concepts.'],
      ['Is coding required for Azure Data Engineering?', 'SQL and Python/PySpark are used heavily for transformation and lakehouse engineering, while Azure Data Factory supports low-code orchestration and parameterized copy workflows.'],
      ['Can an ETL developer (SSIS/Informatica) switch to Azure DE?', 'Yes — existing orchestration, SCD, incremental load and reconciliation instincts map directly to ADF, Databricks and Delta Lake.']
    ],
    modules: [
      m('Data engineering foundations and Azure architecture', 'Trace operational data to analytics-ready outputs using clear Azure service boundaries.', ['Batch vs streaming workloads', 'Resource groups, regions & RBAC', 'ETL vs ELT design tradeoffs', 'Storage vs compute separation'], 'Sketch a source-to-gold Azure architecture with identity and monitoring boundaries.', 'You can describe an Azure data platform as a connected system.'),
      m('SQL, Python and dimensional modeling essentials', 'Strengthen the core languages and modeling patterns used in daily pipeline work.', ['Joins, CTEs & window functions', 'Python files, APIs & error handling', 'Star schemas, grain & SCD Type 2', 'Git branching basics'], 'Transform sample operational tables into a validated star schema in SQL and Python.', 'You can shape and verify analytical datasets with core engineering tools.'),
      m('Azure Data Lake Storage Gen2 design', 'Organize raw, validated and curated data zones cleanly for performance and access control.', ['Hierarchical namespaces', 'Bronze/Silver/Gold folder conventions', 'Parquet vs CSV/JSON tradeoffs', 'Access tiers & lifecycle rules'], 'Design an ADLS Gen2 container layout with partitioning and ACL notes.', 'You can build a maintainable cloud lake layout.'),
      m('Ingestion & orchestration with Azure Data Factory', 'Automate multi-table ingestion using reusable, metadata-driven ADF pipelines.', ['Linked services, datasets & IRs', 'Parameters, Lookup & ForEach loops', 'Watermarks & incremental Copy', 'Triggers, retries & alerts'], 'Build a parameterized incremental load and test a safe rerun.', 'You can orchestrate repeatable cloud ingestion workflows.'),
      m('Distributed processing with Databricks & PySpark', 'Move from single-machine scripts to scalable Spark DataFrames and Delta Lake.', ['Driver vs executor execution', 'Explicit schemas & cleaning', 'Joins, windows & skew handling', 'Delta MERGE & ACID updates'], 'Transform Bronze files into deduplicated Silver Delta tables in Databricks.', 'You can implement reliable distributed transformations.'),
      m('Synapse SQL, Azure SQL & serving patterns', 'Deliver curated Gold tables to relational warehouses, SQL endpoints and BI teams.', ['Dedicated vs serverless SQL concepts', 'Azure SQL serving patterns', 'External tables & views', 'Freshness & SLA expectations'], 'Publish a curated reporting view and verify totals against Silver.', 'You can select the right serving layer for analytics consumers.'),
      m('Security, CI/CD, governance & monitoring', 'Apply production controls before promoting pipelines beyond development.', ['Managed Identity & Key Vault', 'Git CI/CD promotion flow', 'Azure Monitor & failure alerts', 'Data quality & cost awareness'], 'Add secret-free authentication and failure triage notes to an existing pipeline.', 'You can operate and secure cloud data pipelines.'),
      m('Capstone: Azure & Fabric hybrid platform', 'Connect Azure engineering with Microsoft Fabric OneLake shortcuts in a documented build.', ['End-to-end orchestration', 'OneLake shortcut integration', 'Failure replay demonstration', 'Architecture handover README'], 'Present a complete run, recovery test and design tradeoff summary.', 'You can defend a production-shaped Azure Data Engineering project.')
    ]
  },

  'Azure Data Factory': {
    summary: 'Design maintainable, metadata-driven cloud data integration workflows in Azure Data Factory. Master linked services, parameterized datasets, Self-Hosted Integration Runtimes, Lookup/ForEach loops, watermark-based incremental loading, triggers, Key Vault security, CI/CD and failure recovery.',
    who: 'ETL developers (SSIS, Informatica, Talend), SQL/database developers, BI engineers and aspiring Azure Data Engineers building orchestration and cloud migration skills.',
    prereqs: 'Working comfort with SQL queries (SELECT, WHERE, JOIN, MAX) and basic understanding of tables, CSV/JSON files and cloud concepts.',
    outcomes: [
      'Build reusable, metadata-driven Copy pipelines that ingest dozens of tables from one workflow',
      'Implement watermark-driven incremental loads with safe, duplicate-free reruns and backfills',
      'Configure Azure IR, Managed VNet IR and Self-Hosted IR connectivity with Key Vault & Managed Identity',
      'Monitor runs, alert on failures and promote ADF pipelines via Git and CI/CD templates'
    ],
    projectTitle: 'Metadata-Driven SQL-to-ADLS Incremental Ingestion Engine',
    projectDesc: 'Create a single control-table-driven ADF pipeline that reads active source tables, fetches high watermarks, copies changed slices into date-partitioned ADLS Gen2 Parquet folders, logs run status and safely replays a simulated failure.',
    projectSteps: [['CONTROL', 'Metadata Table', 'Tables & watermarks'], ['ORCHESTRATE', 'Lookup + ForEach', 'Dynamic parameters'], ['INGEST', 'Copy Activity', 'Partitioned Parquet'], ['RECOVER', 'Alerts & Replay', 'Idempotent rerun']],
    tools: 'Azure Data Factory · ADLS Gen2 · Azure SQL DB · Self-Hosted IR · Azure Key Vault · Managed Identity · Mapping Data Flows · Azure Monitor · Git / Azure DevOps',
    metaDescHyd: 'Azure Data Factory training in Hyderabad: metadata-driven pipelines, Copy Activity, SHIR, incremental loads, triggers, CI/CD & monitoring with labs.',
    metaDescOnline: 'Live online Azure Data Factory (ADF) course across India. Build parameterized ETL pipelines, watermarks, SHIR connectivity & monitoring workflows.',
    answer: 'Azure Data Factory training focuses on designing reusable, secure and restartable orchestration pipelines for cloud and hybrid data movement.',
    related: ['Azure Data Engineering', 'Azure Data Lake Storage', 'Azure Databricks', 'Data Pipelines'],
    extraFaqs: [
      ['What is the difference between Azure IR and Self-Hosted IR?', 'Azure IR runs inside Microsoft’s cloud for cloud-to-cloud movement. Self-Hosted IR (SHIR) installs inside your private or on-premises network to extract local data securely without opening inbound firewall ports.'],
      ['When should I use Tumbling Window triggers vs Schedule triggers?', 'Tumbling Window triggers track contiguous non-overlapping time slices with built-in backfill, self-dependency and per-window retry support — ideal for historical hourly or daily slices.'],
      ['Does ADF cover Mapping Data Flows as well as Copy Activity?', 'Yes — learn when lightweight Copy + Databricks/SQL is best versus when visual Mapping Data Flows fit transformation requirements.']
    ],
    modules: [
      m('ADF architecture and pipeline building blocks', 'Map real integration requirements onto linked services, datasets, pipelines, activities and integration runtimes.', ['Data Factory Studio tour', 'Linked services vs datasets', 'Control flow vs data movement', 'ETL vs ELT orchestration roles'], 'Diagram a multi-source ingestion flow labeling every ADF resource.', 'You can structure clean ADF architectures before coding.'),
      m('Connections, Managed Identity & Integration Runtimes', 'Wire secure source and sink connections without storing plaintext passwords in JSON.', ['Managed Identity & Key Vault secrets', 'Azure IR vs Managed VNet IR', 'Self-Hosted IR (SHIR) concepts', 'Environment-parameterized connections'], 'Design parameterized Dev/Prod linked services with least-privilege identity.', 'You can trace connectivity and security boundaries end to end.'),
      m('High-throughput Copy Activity & schema mapping', 'Move structured tables and semi-structured files reliably with controlled throughput and types.', ['Source/sink format options', 'Explicit column & type mapping', 'Wildcard paths & binary copy', 'DIU, parallelism & staging'], 'Copy CSV/SQL datasets into Parquet and validate row counts and schemas.', 'You can implement and verify reliable copy pipelines.'),
      m('Dynamic parameters, expressions & metadata-driven design', 'Eliminate duplicated pipelines using control tables, Lookup, ForEach and child pipelines.', ['Pipeline & dataset parameters', 'Expression builder & formatDateTime', 'Lookup, ForEach & Execute Pipeline', 'If Condition & Switch routing'], 'Build one reusable pipeline iterating over 5 tables from a metadata table.', 'You can build maintainable metadata-driven ingestion frameworks.'),
      m('Incremental loading, watermarks & triggers', 'Schedule automated runs that pull only changed records and survive unexpected retries.', ['Full vs incremental watermarks', 'Change tracking & date slices', 'Schedule, Tumbling Window & Event triggers', 'Idempotent writes & backfill plans'], 'Load two consecutive date windows and replay window 1 without duplicates.', 'You can engineer safe, restartable incremental loads.'),
      m('Orchestrating Databricks, SQL & Mapping Data Flows', 'Coordinate external compute cleanly with clear success, failure and completion paths.', ['Databricks Notebook & Job activities', 'Stored Procedure & Script activities', 'Mapping Data Flows overview', 'Passing outputs between activities'], 'Chain ADF Copy → Databricks transform → SQL audit log with error branch.', 'You can choose the right compute engine for each step.'),
      m('Monitoring, error handling & Git CI/CD', 'Support production pipelines calmly through diagnostics, alerts, retries and reviewed releases.', ['Run history & activity JSON outputs', 'Retry policies, timeouts & alerts', 'Git integration & pull requests', 'ARM template Dev→Prod promotion'], 'Break a column intentionally, diagnose the error and document the replay runbook.', 'You can test, release and troubleshoot ADF pipelines safely.'),
      m('Capstone: production-shaped ADF ingestion engine', 'Deliver an end-to-end metadata-driven ingestion project with documentation and recovery proof.', ['Multi-table config table', 'Dynamic partitioned lake output', 'Audit logging & reconciliation', 'Recovery & handover notes'], 'Present a full run, simulated failure recovery and cost/throughput notes.', 'You can walk through a complete enterprise ADF solution in interviews.')
    ]
  },

  'Azure Data Lake Storage': {
    summary: 'Design secure, fast and cost-effective cloud data lakes on Azure Data Lake Storage Gen2 (ADLS Gen2). Learn hierarchical namespaces, container and folder architecture, Parquet/Delta layouts, POSIX ACLs vs RBAC, lifecycle tiers, private networking and integration with ADF, Databricks and Fabric OneLake.',
    who: 'Cloud engineers, Azure Data Engineers, data platform architects and DBAs moving file-based or legacy staging data into scalable object storage.',
    prereqs: 'Basic Azure subscription concepts and familiarity with folders, file formats (CSV/JSON) and database tables.',
    outcomes: [
      'Design scalable ADLS Gen2 container hierarchies aligned with Bronze, Silver and Gold zones',
      'Apply defense-in-depth access control combining Azure RBAC and POSIX ACLs cleanly',
      'Choose optimal file formats, compression, partitioning and lifecycle tier policies to control cost',
      'Connect ADLS Gen2 safely with ADF, Azure Databricks and Microsoft Fabric OneLake shortcuts'
    ],
    projectTitle: 'Governed Multi-Zone ADLS Gen2 Data Lake Blueprint',
    projectDesc: 'Architect a Bronze/Silver/Gold ADLS Gen2 storage design with ABFSS paths, partition standards, RBAC/ACL matrix, Hot→Cool→Archive lifecycle policies and a documented OneLake shortcut integration plan.',
    projectSteps: [['ZONES', 'Containers', 'Bronze / Silver / Gold'], ['LAYOUT', 'Partitions', 'Parquet + sizing'], ['SECURITY', 'RBAC + ACLs', 'Least-privilege access'], ['GOVERN', 'Lifecycle', 'Tiers & retention']],
    tools: 'ADLS Gen2 · Azure Blob Storage · ABFSS · Parquet · Delta Lake · Azure RBAC & POSIX ACLs · Microsoft Entra ID · Azure Policy · OneLake Shortcuts',
    metaDescHyd: 'Azure Data Lake Storage Gen2 training in Hyderabad: hierarchical namespaces, medallion folders, RBAC/ACLs, Parquet sizing, lifecycle tiers & OneLake.',
    metaDescOnline: 'Live online ADLS Gen2 training across India: design secure, cost-optimized Azure data lakes with ACLs, partitioning, lifecycle tiers & Databricks integration.',
    answer: 'ADLS Gen2 training teaches how to structure, secure, optimize and govern scalable object storage for analytics, Spark and Microsoft Fabric.',
    related: ['Azure Data Engineering', 'Azure Data Factory', 'Azure Databricks', 'OneLake'],
    extraFaqs: [
      ['Why use ADLS Gen2 instead of standard Azure Blob Storage?', 'ADLS Gen2 adds a hierarchical namespace on top of Blob Storage, enabling true directories, atomic folder renames, fine-grained POSIX ACLs and significantly faster metadata operations for Spark and analytics engines.'],
      ['What is the difference between RBAC and ACLs in ADLS Gen2?', 'RBAC controls broad container/account-level permissions (coarse-grained), while POSIX ACLs control folder- and file-level read/write/execute access (fine-grained) using Microsoft Entra ID groups.'],
      ['Can Microsoft Fabric access ADLS Gen2 without copying data?', 'Yes — OneLake shortcuts let Fabric Lakehouses read ADLS Gen2 Delta/Parquet folders directly in place when permissions and network access are configured.']
    ],
    modules: [
      m('Object storage & ADLS Gen2 hierarchical namespace', 'Understand why flat blob storage falls short for analytics and how ADLS Gen2 solves directory semantics.', ['Blob vs ADLS Gen2 architecture', 'Atomic renames & directory trees', 'ABFSS URI anatomy', 'Redundancy options (LRS/ZRS/GRS)'], 'Compare storage behaviors for renaming and listing 10,000 partitioned files.', 'You can justify ADLS Gen2 design choices for analytics workloads.'),
      m('Zone design & naming conventions', 'Create predictable storage structures that prevent messy “data swamps.”', ['Bronze, Silver, Gold & Sandbox zones', 'Container vs directory boundaries', 'Deterministic naming standards', 'Retention & quarantine folders'], 'Publish a folder blueprint for three departments sharing one data lake.', 'You can design readable, multi-team lake layouts.'),
      m('File formats, compression & partitioning', 'Balance ingestion simplicity, query speed and storage cost through smart physical layouts.', ['CSV & JSON vs Parquet & Delta', 'Snappy/Zstd compression tradeoffs', 'Partition pruning & cardinality traps', 'Avoiding the small-files problem'], 'Compare query bytes scanned for unpartitioned CSV vs partitioned Parquet.', 'You can choose formats and partition keys using evidence.'),
      m('Identity, RBAC & POSIX ACL security', 'Lock down raw PII and team folders using Microsoft Entra ID groups and least privilege.', ['RBAC evaluation order vs ACLs', 'Default vs access ACL inheritance', 'Managed Identity service access', 'Shared Key disabling best practices'], 'Write a complete permission matrix for engineers, analysts and pipelines.', 'You can design auditable ADLS Gen2 access control.'),
      m('Networking, encryption & compliance', 'Protect sensitive storage endpoints from public exposure and accidental deletion.', ['Private endpoints & firewall rules', 'Soft delete & point-in-time restore', 'Encryption at rest & CMK overview', 'Diagnostic logs & auditing'], 'Draft a security checklist covering network rules, recovery and audit trails.', 'You can harden an ADLS Gen2 account for enterprise review.'),
      m('Lifecycle management & cost optimization', 'Control growing storage bills by automating tier transitions and stale-file cleanup.', ['Hot, Cool, Cold & Archive tiers', 'Automated lifecycle rules', 'Transaction & egress cost drivers', 'Orphaned temp/checkpoint cleanup'], 'Create a 3-tier retention policy matching SLA and compliance needs.', 'You can keep lake storage costs predictable at scale.'),
      m('Integrating ADLS Gen2 with ADF, Databricks & Fabric', 'Connect downstream compute engines cleanly using consistent URIs and identities.', ['ADF linked services & staging', 'Databricks Unity Catalog external locations', 'OneLake ADLS Gen2 shortcuts', 'Concurrent read/write safety'], 'Trace permissions for a shortcut exposing Gold Delta tables in Fabric.', 'You can connect one governed lake to multiple compute engines.'),
      m('Capstone: enterprise ADLS Gen2 design specification', 'Assemble zone layout, format standards, ACL matrix, lifecycle rules and monitoring plan.', ['End-to-end architecture doc', 'Access & security review', 'Cost estimate framework', 'Operational handover checklist'], 'Present a complete data lake storage design ready for peer review.', 'You can own ADLS Gen2 storage architecture in real projects.')
    ]
  },

  'Azure Synapse Analytics': {
    summary: 'Build cloud analytics and SQL warehousing solutions using Azure Synapse Analytics. Compare serverless SQL pools, dedicated SQL pools and Spark integration, practice external tables over ADLS Gen2, dimensional modeling, query optimization, distribution design and how Synapse workloads map to Microsoft Fabric.',
    who: 'SQL developers, BI/data warehouse engineers and Azure Data Engineers supporting enterprise analytical SQL and migrating or integrating with Microsoft Fabric.',
    prereqs: 'Comfortable with T-SQL (joins, aggregations, views, CTEs) and basic relational modeling (primary keys, star schemas).',
    outcomes: [
      'Choose accurately between Serverless SQL pools, Dedicated SQL pools and Spark pools by workload',
      'Query Parquet and Delta files in ADLS Gen2 directly using OPENROWSET and external tables',
      'Design hash, round-robin and replicated distributions for scalable analytical queries',
      'Plan smooth interoperability or migration patterns between Synapse Analytics and Microsoft Fabric'
    ],
    projectTitle: 'Cloud Analytical Warehouse over ADLS Gen2 (Synapse + Fabric Map)',
    projectDesc: 'Model a star schema served via Synapse SQL patterns, create external views over partitioned Parquet/Delta data, optimize distribution and indexing choices, and map each asset to its Microsoft Fabric equivalent.',
    projectSteps: [['LAKE', 'ADLS Gen2', 'Parquet / Delta'], ['QUERY', 'Serverless SQL', 'External views'], ['MODEL', 'Dedicated SQL', 'Star schema'], ['EVOLVE', 'Fabric Map', 'Warehouse / Lakehouse']],
    tools: 'Azure Synapse Analytics · Serverless SQL · Dedicated SQL · T-SQL · ADLS Gen2 · OPENROWSET · External Tables · Parquet / Delta · Synapse Pipelines · Microsoft Fabric',
    metaDescHyd: 'Azure Synapse Analytics training in Hyderabad: Serverless & Dedicated SQL pools, external tables, star schemas, tuning & Microsoft Fabric migration.',
    metaDescOnline: 'Live online Azure Synapse Analytics course across India. Master Serverless SQL, Dedicated SQL pools, distributions, data lake queries & Fabric mapping.',
    answer: 'Azure Synapse Analytics training develops cloud SQL warehousing, direct data-lake querying and workload optimization skills — plus mapping to Microsoft Fabric.',
    related: ['Azure Data Engineering', 'Azure SQL Database', 'Data Warehousing', 'Fabric Data Warehouse'],
    extraFaqs: [
      ['Should I still learn Azure Synapse Analytics with Microsoft Fabric out?', 'Yes if you maintain or interview for existing enterprise Azure stacks. Many large organizations still run Synapse in production, and understanding Synapse SQL concepts directly accelerates learning Fabric Data Warehouse.'],
      ['Serverless SQL pool vs Dedicated SQL pool — what is the difference?', 'Serverless SQL is pay-per-TB-processed with zero provisioned clusters — great for ad-hoc exploration and logical views over ADLS Gen2. Dedicated SQL reserves MPP compute for consistent, high-concurrency enterprise warehousing.'],
      ['How does Synapse map to Microsoft Fabric?', 'Synapse Serverless/Spark aligns closely with Fabric Lakehouse; Dedicated SQL aligns with Fabric Data Warehouse; Synapse Pipelines align with Fabric Data Factory.']
    ],
    modules: [
      m('Synapse workspace architecture & pool types', 'Understand how Synapse unifies SQL analytics, Spark and pipelines inside one workspace.', ['Workspace, linked services & storage', 'Serverless SQL vs Dedicated SQL', 'Synapse Spark & pipelines overview', 'When Synapse fits vs Fabric'], 'Match five enterprise analytics scenarios to the best Synapse pool.', 'You can select the right Synapse engine for each workload.'),
      m('Serverless SQL over ADLS Gen2', 'Query Parquet, CSV and Delta files directly inside your data lake without copying data.', ['OPENROWSET & filepath() pruning', 'External tables & logical data warehouse', 'Partition elimination in queries', 'Cost controls per TB scanned'], 'Create Serverless SQL views querying date-partitioned lake folders.', 'You can build low-cost logical warehouses over ADLS Gen2.'),
      m('Dedicated SQL pool architecture & distributions', 'Understand MPP storage across 60 distributions and why skew kills query speed.', ['Hash vs Round-Robin vs Replicated', 'Choosing distribution keys wisely', 'Data movement (Shuffle/Broadcast)', 'Monitoring skew with DMVs'], 'Compare execution plans for poorly vs well-distributed fact tables.', 'You can design balanced MPP warehouse tables.'),
      m('Indexing, partitioning & loading patterns', 'Load millions of rows cleanly with COPY INTO and store tables for fast column scans.', ['Clustered Columnstore vs Heap', 'Table partitioning tradeoffs', 'Fast ingestion via COPY INTO', 'Statistics maintenance'], 'Load a star schema with COPY INTO and verify partition row distribution.', 'You can optimize analytical storage and bulk loads.'),
      m('Dimensional modeling & T-SQL transformations', 'Build reliable facts, dimensions and SCD Type 2 views using readable analytical SQL.', ['Fact/dimension grain & keys', 'CTAS (Create Table As Select)', 'Handling SCD Type 1 & Type 2', 'Reconciliation & audit queries'], 'Implement a fact + 3 dimension load using CTAS patterns.', 'You can build maintainable SQL warehouse transformations.'),
      m('Security, workload management & cost control', 'Control access, query concurrency and spend inside multi-team analytics environments.', ['Entra ID auth & RBAC roles', 'Row-level & column-level security', 'Dynamic data masking', 'Auto-pause & query cost limits'], 'Configure a least-privilege access plan separating ETL and BI users.', 'You can govern enterprise SQL analytics securely.'),
      m('Synapse to Microsoft Fabric interoperability', 'Bridge existing Synapse skills and assets forward into modern Fabric workspaces.', ['Concept mapping: Synapse → Fabric', 'Sharing ADLS Delta via OneLake shortcuts', 'T-SQL compatibility considerations', 'Modernization planning checklist'], 'Draft a practical side-by-side map migrating one Synapse workload to Fabric.', 'You can advise teams maintaining or evolving Synapse stacks.'),
      m('Capstone: analytical warehouse & query tuning review', 'Deliver a documented Synapse SQL warehouse model with tuning evidence and Fabric comparison.', ['External views + star schema', 'Distribution & indexing rationale', 'Query cost & scan verification', 'Fabric migration brief'], 'Walk through schema decisions, plan fixes and cost controls.', 'You can present cloud warehousing expertise confidently.')
    ]
  },

  'Azure Databricks': {
    summary: 'Build scalable lakehouse pipelines on Azure Databricks using Apache Spark, PySpark, Spark SQL, Delta Lake, Auto Loader, Unity Catalog concepts and Databricks Workflows. Decouple ADLS Gen2 storage from ephemeral Job clusters while mastering performance tuning and CI/CD.',
    who: 'Python/SQL developers, ETL developers, Spark beginners and Azure Data Engineers preparing for production Databricks lakehouse projects.',
    prereqs: 'Basic SQL and Python familiarity (variables, loops, functions, collections). Prior Spark experience is not required.',
    outcomes: [
      'Architect decoupled Azure Databricks platforms separating Control Plane, Job clusters and ADLS Gen2',
      'Build incremental Medallion (Bronze/Silver/Gold) pipelines using Auto Loader and Delta MERGE',
      'Diagnose slow Spark jobs via Spark UI (shuffles, skew, UDF overhead, small-file compaction)',
      'Govern tables securely with Key Vault secret scopes, Unity Catalog concepts and automated Workflows'
    ],
    projectTitle: 'Azure Databricks Medallion Lakehouse with Workflows',
    projectDesc: 'Land raw incremental CSV/JSON extracts in ADLS Gen2, ingest with structured schemas into Bronze Delta tables, deduplicate and merge into Silver, publish Gold aggregates, schedule as an ephemeral Job cluster Workflow and document one optimization win.',
    projectSteps: [['RAW', 'ADLS Gen2', 'Incremental files'], ['INGEST', 'Auto Loader', 'Bronze Delta'], ['CURATE', 'PySpark + MERGE', 'Silver & Gold'], ['OPERATE', 'Workflows', 'Job cluster + alerts']],
    tools: 'Azure Databricks · Apache Spark · PySpark · Spark SQL · Delta Lake · Auto Loader · Unity Catalog · Databricks Workflows · ADLS Gen2 · Key Vault · Git',
    metaDescHyd: 'Azure Databricks training in Hyderabad: Spark, PySpark, Delta Lake, Auto Loader, Unity Catalog, Medallion pipelines & tuning with hands-on projects.',
    metaDescOnline: 'Live online Azure Databricks course across India. Build PySpark + Delta Lake medallion pipelines, Workflows, Job clusters & optimization labs.',
    answer: 'Azure Databricks training covers managed Apache Spark, PySpark, Delta Lake, medallion architecture, job orchestration and performance tuning on Azure.',
    related: ['PySpark', 'Delta Lake', 'Azure Data Factory', 'Lakehouse Architecture'],
    extraFaqs: [
      ['Why use Job clusters instead of All-purpose clusters in production?', 'All-purpose clusters stay alive for interactive notebook editing and cost more per DBU. Job clusters spin up only for scheduled tasks and terminate immediately afterward, cutting production compute costs.'],
      ['How does Azure Databricks integrate with Azure Data Factory?', 'ADF handles broad source extraction into ADLS Gen2 and triggers parameterized Databricks Workflows or Notebook activities for Spark/Delta transformations.'],
      ['Can Azure Databricks tables be shared directly with Microsoft Fabric?', 'Yes — open Delta tables stored in ADLS Gen2 can be exposed inside Microsoft Fabric Lakehouses using zero-copy OneLake shortcuts.']
    ],
    modules: [
      m('Azure Databricks workspace & decoupled architecture', 'Understand Control Plane vs Data Plane, clusters, DBFS vs ADLS Gen2 and notebooks.', ['Control Plane vs Data Plane', 'All-purpose vs Job clusters', 'Auto-termination & cluster sizing', 'Secure ADLS Gen2 access (ABFSS)'], 'Configure a clean notebook structure connecting to sample lake storage.', 'You can explain how Azure Databricks separates storage and compute.'),
      m('PySpark DataFrames & explicit schemas', 'Process structured and semi-structured files safely with typed schemas and cleaning functions.', ['Spark lazy evaluation & actions', 'StructType explicit schemas', 'Corrupt-record handling', 'Column transforms & built-in functions'], 'Read messy JSON/CSV extracts into typed, validated DataFrames.', 'You can write deterministic, fault-tolerant ingestion code.'),
      m('Joins, aggregations, windows & Spark SQL', 'Express analytical transformations cleanly across both PySpark and Spark SQL.', ['Join types & anti-joins', 'Window deduplication (row_number)', 'GroupBy KPIs & reconciliations', 'Temp views & Spark SQL'], 'Deduplicate event records and compute daily KPIs using windows and joins.', 'You can implement complex business logic at scale.'),
      m('Delta Lake ACID tables & Medallion Architecture', 'Build dependable Bronze, Silver and Gold layers with ACID updates and history.', ['Transaction log (_delta_log)', 'Delta MERGE incremental upserts', 'Schema enforcement vs evolution', 'Time travel & restore'], 'Build a repeatable Bronze→Silver→Gold Delta merge and test double runs.', 'You can build idempotent medallion pipelines in Databricks.'),
      m('Incremental file ingestion & Auto Loader', 'Avoid reprocessing entire folders every night using checkpointed incremental discovery.', ['Batch vs incremental checkpoints', 'Auto Loader (cloudFiles) overview', 'Late-arriving records & rescue column', 'Watermark strategies'], 'Simulate day 1 and day 2 file arrivals and verify only new files process.', 'You can ingest continuously growing cloud storage efficiently.'),
      m('Performance tuning & cost control', 'Fix slow jobs with evidence from the Spark UI and Delta table layout.', ['Shuffles, broadcast joins & AQE', 'Handling data skew cleanly', 'Avoiding Python UDF bottlenecks', 'OPTIMIZE, Z-ORDER & VACUUM'], 'Compare execution plans before and after fixing an inefficient join.', 'You can diagnose and optimize real Databricks bottlenecks.'),
      m('Unity Catalog, secrets, Git & Workflows', 'Promote tested notebooks safely into governed, observable production jobs.', ['Unity Catalog 3-level namespace', 'Key Vault backed secret scopes', 'Databricks Git Repos & CI/CD', 'Workflows tasks, retries & alerts'], 'Package 3 notebooks into a parameterized multi-task Workflow.', 'You can schedule, secure and operate Databricks jobs cleanly.'),
      m('Capstone: Azure Databricks lakehouse workflow', 'Present a reproducible, governed Databricks pipeline with tuning evidence and Fabric notes.', ['End-to-end medallion build', 'Quality checks & quarantine table', 'Cost/cluster configuration note', 'OneLake shortcut compatibility'], 'Run a complete workflow, replay a day and explain one optimization.', 'You can showcase an interview-ready Databricks lakehouse project.')
    ]
  },

  'Azure SQL Database': {
    summary: 'Master Microsoft’s managed relational database service for data engineers. Learn Azure SQL architecture, schema design, indexing, transactions, query plan tuning, security (Entra ID, firewall, row-level security), backup/recovery and feeding ADF, Databricks and Fabric pipelines reliably.',
    who: 'SQL developers, DBAs, backend developers and Data Engineers using Azure SQL as an operational source, metadata control store or analytical serving layer.',
    prereqs: 'Basic familiarity with tables, primary/foreign keys and simple SELECT/INSERT/UPDATE queries.',
    outcomes: [
      'Design clean relational schemas, constraints and indexing strategies for fast OLTP and serving queries',
      'Read SQL execution plans to eliminate scans, implicit conversions and locking bottlenecks',
      'Configure Entra ID authentication, least-privilege roles, firewall rules and encryption',
      'Use Azure SQL as a reliable ADF metadata control table and incremental extraction source'
    ],
    projectTitle: 'Operational Source & Metadata Control Database on Azure SQL',
    projectDesc: 'Design a normalized retail schema plus an ADF pipeline control/audit schema, seed realistic records, optimize slow lookup queries using indexes and execution plans, implement Row-Level Security and document incremental watermark extraction.',
    projectSteps: [['SCHEMA', 'Normalized Tables', 'Keys & constraints'], ['CONTROL', 'Watermark Store', 'Pipeline metadata'], ['TUNE', 'Indexes & Plans', 'Query optimization'], ['SECURE', 'RBAC & RLS', 'Least-privilege access']],
    tools: 'Azure SQL Database · T-SQL · Execution Plans · Indexing · Stored Procedures · Row-Level Security · Entra ID Auth · Backups/PITR · ADF Integration',
    metaDescHyd: 'Azure SQL Database training in Hyderabad: T-SQL, schema design, indexing, execution plans, security, PITR backups & ADF/Fabric integration.',
    metaDescOnline: 'Live online Azure SQL Database course across India. Master managed relational design, query tuning, security & pipeline metadata control stores.',
    answer: 'Azure SQL Database training equips data engineers and developers to design, secure, tune and integrate managed relational databases in cloud pipelines.',
    related: ['SQL', 'Advanced SQL', 'Azure Data Factory', 'Azure Synapse Analytics'],
    extraFaqs: [
      ['How is Azure SQL Database used in Data Engineering pipelines?', 'It commonly serves three roles: an operational source database, a metadata/audit control table powering ADF/Fabric pipelines, or a low-latency serving store for curated Gold summaries.'],
      ['Single database vs Elastic pool — when do you choose each?', 'Choose a single database for isolated predictable workloads; choose an Elastic pool when many small databases share sporadic peak usage so they pool DTU/vCore capacity efficiently.'],
      ['Does this cover query tuning and execution plans?', 'Yes — learn clustered/non-clustered indexes, covering indexes, SARGability, parameter sniffing awareness and reading actual execution plans.']
    ],
    modules: [
      m('Azure SQL deployment models & architecture', 'Compare Single Database, Elastic Pools and Managed Instance with clear workload guidance.', ['DTU vs vCore purchasing models', 'Serverless auto-pause tier', 'Logical server & firewall concepts', 'OLTP vs analytical serving role'], 'Select an Azure SQL tier for three cost/latency requirements.', 'You can pick the right managed SQL model without overspending.'),
      m('Relational schema design & integrity', 'Build normalized tables with strict keys, types and constraints that protect downstream data.', ['Normalization (1NF–3NF)', 'Primary, foreign & unique keys', 'Choosing right-sized data types', 'Check constraints & defaults'], 'Create a clean 6-table operational schema with proper referential integrity.', 'You can prevent dirty data at the relational source.'),
      m('T-SQL programmability for data pipelines', 'Write clean stored procedures, views, CTEs and atomic transactions for ETL control.', ['Views, CTEs & inline TVFs', 'Stored procedures with parameters', 'TRY/CATCH error handling', 'Transactions & isolation basics'], 'Write a watermark-update stored procedure wrapped in safe transaction logic.', 'You can build reliable database-side pipeline helpers.'),
      m('Indexing & execution plan tuning', 'Find why a query slows down using execution plans instead of adding random indexes.', ['Clustered vs non-clustered indexes', 'Covering indexes & INCLUDE columns', 'SARGable predicates & seek vs scan', 'Index fragmentation & write overhead'], 'Capture before/after logical reads on a slow join query.', 'You can tune queries measurably using execution evidence.'),
      m('Designing ADF & Fabric metadata control stores', 'Power metadata-driven ingestion pipelines cleanly using Azure SQL control tables.', ['Active table & watermark registry', 'Run audit & row-count log tables', 'Error capture & replay flags', 'Change tracking overview'], 'Create and populate a metadata control schema for 10 sample tables.', 'You can back enterprise ingestion engines with Azure SQL.'),
      m('Security, Entra ID & data protection', 'Lock down databases with identity-based access, masking and row-level policies.', ['Microsoft Entra ID authentication', 'Least-privilege roles & schemas', 'Row-Level Security (RLS) & masking', 'TLS & Transparent Data Encryption'], 'Implement RLS so regional users see only their own territory rows.', 'You can secure relational data without breaking pipelines.'),
      m('Backups, high availability & cost hygiene', 'Plan recovery points, failover readiness and practical monitoring alerts.', ['Point-in-time restore (PITR)', 'Geo-replication concepts', 'Query Store & top-query tracking', 'Preventing runaway DTU/vCore bills'], 'Document RPO/RTO expectations and inspect simulated slow-query history.', 'You can support and monitor Azure SQL reliably.'),
      m('Capstone: operational & pipeline-control database', 'Combine normalized tables, metadata store, tuned queries, RLS and ADF extraction docs.', ['Full SQL DDL & seed scripts', 'Tuned query evidence', 'Security & backup checklist', 'Watermark extraction contract'], 'Demo incremental reads, RLS isolation and query tuning results.', 'You can integrate Azure SQL confidently into cloud data stacks.')
    ]
  }
};
