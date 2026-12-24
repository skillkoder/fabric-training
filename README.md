# SkillKoder · Data Engineering Training (`fabric.skillkoder.in`)

Static, frontend-only training website containing **Data Engineering** pages (Core Data Engineering, Big Data Engineering, Azure Data Engineering, and Microsoft Fabric Data Engineering), deployed to GitHub Pages at **`https://fabric.skillkoder.in`**.

## Included

- **32 Data Engineering courses** (64 Hyderabad classroom and India-wide live online landing pages + legacy redirects):
  - **Core Data Engineering** (9): SQL, Advanced SQL, Python for Data Engineering, Data Warehousing, Data Modelling, Data Pipelines, Git and GitHub, CI/CD, Linux Fundamentals
  - **Big Data Engineering** (8): Apache Spark, PySpark, Databricks, Delta Lake, Medallion Architecture, Lakehouse Architecture, ETL and ELT, Distributed Data Processing
  - **Azure Data Engineering** (6): Azure Data Engineering, Azure Data Factory, Azure Data Lake Storage, Azure Synapse Analytics, Azure Databricks, Azure SQL Database
  - **Microsoft Fabric Data Engineering** (9): Microsoft Fabric Fundamentals, Microsoft Fabric Data Engineering, Microsoft Fabric Data Factory, Fabric Lakehouse, Fabric Data Warehouse, OneLake, Fabric Data Pipelines, Real-Time Intelligence, DP-700 Certification Preparation
- **14 technical blog guides** and 7 blog category pages
- **Institute & career pages**: Home, All Courses, About, Contact, Free Demo, Projects, Trainers, Student Reviews, Careers, FAQ, Data Engineering Projects/Interview Questions, Azure DE Roadmap/Jobs/Salary/Interview Questions, Fabric Training/Roadmap/Learning Path/Certifications/Interview Questions
- `sitemap.xml`, `robots.txt`, `404.html`, `azure-data-engineer-syllabus.txt`, Google Search Console verification tag, and `assets/`

## Build, preview and deploy

1. Install Node.js 20 or newer. No npm packages are required.
2. Run `npm run build` to generate `dist/` (110 static pages).
3. Run `npm test` to verify routes, metadata, links, forms, and `CNAME`.
4. Run `npm run preview` to preview locally at `http://localhost:4173`.
5. Run `npm run deploy` from `main` to build, test, commit, and push to `origin/main` (triggers `.github/workflows/pages.yml` to publish `dist/` to `https://fabric.skillkoder.in`). Use `npm run deploy -- --dry-run` to validate without pushing.
