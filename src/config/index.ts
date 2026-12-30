import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Rifky Ramdhani — Data Engineer",
  author: "Rifky Ramdhani",
  description:
    "Data Engineer with 3+ years of experience building ETL/ELT pipelines, optimizing SQL performance and automating data operations with Python.",
  lang: "en",
  navLinks: [
    { text: "About", href: "#about" },
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "Skills", href: "#skills" },
    { text: "Certifications", href: "#certifications" },
    { text: "Contact", href: "#contact" },
  ],
  socialLinks: [
    { text: "LinkedIn", href: "https://www.linkedin.com/in/rifkyramdhani/" },
    { text: "Github", href: "https://github.com/rifkyramdhani" },
    {
      text: "Credly",
      href: "https://www.credly.com/users/rifkyramdhani/badges/credly",
    },
    {
      text: "Download CV",
      href: "/Rifky-Ramdhani-Resume.pdf",
    },
  ],
  socialImage: "/og.png",
  canonicalURL: "https://rifkyramdhani.github.io",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Rifky Ramdhani",
    roles: [
      "Data Engineer",
      "ETL / ELT Pipelines",
      "SQL Optimization",
      "Python Automation",
    ],
    summary:
      "Data Engineer at Insignia with 3+ years of experience building ETL/ELT pipelines, automating workflows in Python and optimizing SQL performance. Recent consulting work covers a BigQuery-to-Snowflake migration with dbt, Databricks lakehouse use cases, and AWS Glue and Redshift optimization for banking and automotive clients.",
    email: "rifkyramdhani@gmail.com",
  },
  experience: [
    {
      company: "Insignia",
      role: "Data Engineer",
      location: "West Jakarta, Indonesia",
      startDate: "Sep 2026",
      endDate: "Present",
      current: true,
      engagements: [
        {
          title: "Snowflake migration proof of concept, banking client",
          summary: [
            "Converted 143 BigQuery SQL jobs scheduled in Airflow into a single dbt project on Snowflake, reading Apache Iceberg tables on Amazon S3 ingested by a partner team; all models ran without errors on test data. Used Snowflake Cortex Code to assist the conversion.",
            "Migrated 39 BigQuery scheduled queries to Snowflake, replacing clock-based schedules with dependency-based Task Graphs and building Dynamic Tables as an alternative.",
            "Built Snowflake Semantic Views from the client's LookML and tested two Looker migration paths: lift and shift (keep LookML, convert its SQL to Snowflake) and modernization (rework LookML for Semantic Views).",
          ],
        },
        {
          title: "Databricks lakehouse use cases",
          summary: [
            "Built incremental pipelines with Auto Loader that ingest PDF documents and newly arriving event files from Amazon S3 into Medallion layers (Bronze, Silver, Gold), with PII masking.",
            "Created AI/BI dashboards and a Databricks Apps portal with the AI team's Agent Bricks chatbot integrated.",
            "Enabled chat over PDF documents stored in Unity Catalog volumes with a Genie Agent, and used Genie Code for AI-assisted development.",
          ],
        },
        {
          title:
            "AWS Glue and Redshift optimization proposal, automotive client",
          summary: [
            "Analyzed 20 long-running AWS Glue jobs and their Redshift queries, tracing delays to full reloads, single-partition processing and workflow scheduling, with Claude Code assisting the analysis.",
            "Proposed incremental loads, query rewrites and moving Redshift extract jobs outside business hours; projected to cut one key job from 5.4 hours to under 45 minutes.",
          ],
        },
      ],
      tech: [
        "Snowflake",
        "dbt",
        "BigQuery",
        "Airflow",
        "Apache Iceberg",
        "Looker (LookML)",
        "Databricks",
        "Auto Loader",
        "Unity Catalog",
        "Amazon S3",
        "AWS Glue",
        "Redshift",
      ],
    },
    {
      company: "Bina Nusantara University, IT Division",
      role: "Data Engineer",
      location: "West Jakarta, Indonesia",
      startDate: "Feb 2023",
      endDate: "Jun 2026",
      summary: [
        "Cut query execution time by up to 70% by optimizing SQL in SQL Server and PostgreSQL ETL pipelines.",
        "Reduced Delman Data Lab (ETL tool) storage usage by 94% with a Python script that cleaned 595 GB of inactive cache data, removing manual maintenance.",
        "Sustained a 100% ETL job success rate with Python scripts for monitoring and automated error recovery.",
        "Improved data quality and scheduled-run reliability of ETL pipelines in Azure Data Factory, Google BigQuery and Databricks.",
        "Delivered 10+ data engineering requests per month, building and updating ETL pipelines (Full, Incremental and Delta Load) and helping migrate ETL from SSIS to Delman Data Lab.",
        "Built Tableau dashboards and validated data to ensure accurate business reporting.",
        "Scheduled ETL jobs; troubleshot and tuned on-premises systems with vendors and infrastructure teams.",
      ],
      tech: [
        "Python",
        "SQL Server",
        "PostgreSQL",
        "Azure Data Factory",
        "BigQuery",
        "Databricks",
        "SSIS",
        "Delman Data Lab",
        "Tableau",
      ],
    },
  ],
  education: [
    {
      school: "Bina Nusantara University",
      degree: "Bachelor's Degree in Information Systems",
      location: "Jakarta, Indonesia",
      period: "Nov 2021 – Jul 2024",
      detail: "GPA 3.65 / 4.00 · Cum Laude",
    },
    {
      school: "State Polytechnic of Malang",
      degree: "Diploma in Mechanical Engineering",
      location: "Malang, Indonesia",
      period: "Aug 2016 – Aug 2019",
      detail: "GPA 3.39 / 4.00",
    },
  ],
  projects: [
    {
      name: "Quick-Commerce Data Warehouse (Snowflake, dbt, Airflow)",
      year: "2026",
      summary:
        "Daily batch pipeline on synthetic data (315,000 orders, 1.2 million delivery events). Airflow orchestrates loads into Snowflake, and dbt builds incremental, deduplicated models with SCD Type 2 price history, reconciled against known correct answers. Adds near-real-time order status with Streams and Tasks, a Streamlit dashboard, and a Cortex Analyst chat on a Semantic View.",
      links: [
        {
          text: "Documentation",
          href: "https://github.com/rifkyramdhani/data-engineer-portfolio/tree/main/snowflake/quick-commerce-warehouse",
        },
      ],
      image: "/project-quick-commerce.svg",
      tags: [
        "Snowflake",
        "dbt",
        "Apache Airflow",
        "Streamlit",
        "Cortex Analyst",
        "Python",
        "Docker",
        "DuckDB",
      ],
    },
    {
      name: "E-Commerce Data Engineering Pipeline (Microsoft Fabric)",
      year: "2026",
      summary:
        "End-to-end Medallion Architecture (Bronze, Silver, Gold) on Microsoft Fabric Lakehouse and Delta Lake. PySpark pipelines handle cleaning, de-duplication, null handling, timestamp standardization and feature engineering, and business-ready Gold tables are served to Power BI through Direct Lake.",
      links: [
        {
          text: "Documentation",
          href: "https://github.com/rifkyramdhani/data-engineer-portfolio/tree/main/microsoft-fabric/fabric-medallion-ecommerce-pipeline",
        },
      ],
      image: "/project-medallion.svg",
      tags: [
        "Microsoft Fabric",
        "PySpark",
        "Delta Lake",
        "Spark SQL",
        "OneLake",
        "Power BI",
      ],
    },
    {
      name: "E-Commerce Business Performance with SQL",
      year: "2022",
      summary:
        "Analysis of annual customer activity, product category performance and payment method usage using PostgreSQL, built for the Rakamin Academy Data Science Bootcamp.",
      links: [
        {
          text: "Documentation",
          href: "https://drive.google.com/file/d/1aOqiv_a-ct-bXiA8jLmUvGvlRCrjfdrF/view",
        },
      ],
      image: "/project-sql.svg",
      tags: ["PostgreSQL", "SQL"],
    },
    {
      name: "Machine Learning: E-Commerce Customer Churn Prediction",
      year: "2022",
      summary:
        "An end-to-end customer churn prediction model covering business understanding, data preprocessing, model evaluation and business recommendations, built for the Rakamin Academy Data Science Bootcamp final project.",
      links: [
        {
          text: "Documentation",
          href: "https://drive.google.com/file/d/1MjDdBDcV201zsV56D28MeTl00OQ1WZvZ/view",
        },
      ],
      image: "/project-churn.svg",
      tags: ["Python", "Pandas", "NumPy", "Google Colab"],
    },
    {
      name: "Tableau Analytics Portfolio",
      year: "2022, 2026",
      summary:
        "Three interactive Tableau dashboards on public datasets: Netflix content, US flight delays, and global energy and CO₂ emissions.",
      links: [
        {
          text: "Documentation",
          href: "https://drive.google.com/file/d/1D5mSBjCkpcWlBYOKhUROM-uEIK_eo3pN/view?usp=sharing",
        },
        {
          text: "Dashboard",
          href: "https://public.tableau.com/app/profile/rifky.ramdhani/vizzes",
        },
      ],
      image: "/project-tableau.svg",
      tags: ["Tableau", "Dashboards"],
    },
    {
      name: "Image Classification with TensorFlow",
      year: "2022",
      summary:
        "A CNN built with TensorFlow that predicts rock, paper and scissors hand gestures, trained in Python on Google Colab.",
      links: [
        {
          text: "Notebook",
          href: "https://colab.research.google.com/drive/13YwBd7uNvJS6XGSqGIwAnqSqAhdkUebP#scrollTo=6Uk4Rj-oI2F5",
        },
      ],
      image: "/project-cnn.svg",
      tags: ["TensorFlow", "CNN", "Python"],
    },
  ],
  skills: [
    {
      title: "Programming Languages",
      items: [
        "Python",
        "SQL",
        "PostgreSQL",
        "SQL Server",
        "MySQL",
        "Oracle",
        "PySpark",
        "Spark SQL",
      ],
    },
    {
      title: "Data Pipelines & Orchestration",
      items: [
        "Apache Airflow",
        "dbt",
        "SQL Server Integration Services (SSIS)",
        "Delman Data Lab",
      ],
    },
    {
      title: "Cloud & Data Platforms",
      items: [
        "Snowflake (Iceberg Tables, Tasks, Streams, Dynamic Tables)",
        "Databricks",
        "AWS (S3, Glue, Redshift)",
        "Google BigQuery",
        "Azure Data Factory",
        "Microsoft Fabric",
        "Apache Iceberg",
        "Delta Lake",
      ],
    },
    {
      title: "Databricks",
      items: [
        "Auto Loader",
        "Lakeflow Spark Declarative Pipelines",
        "Unity Catalog",
        "Asset Bundles",
        "AI/BI Dashboards",
        "Databricks Apps",
        "Genie Agents",
        "Agent Bricks (integration)",
        "Serverless SQL",
      ],
    },
    {
      title: "Concepts & Methods",
      items: [
        "ETL / ELT",
        "Full / Incremental / Delta Load",
        "Medallion Architecture",
        "Data Validation",
        "Data Governance (PII Masking, Row-Level Security)",
        "Data Migration",
        "SQL Query Optimization",
        "Agile (Scrum / Waterfall)",
      ],
    },
    {
      title: "BI & Semantic Layer",
      items: [
        "Snowflake Semantic Views",
        "Cortex Analyst",
        "Looker (LookML)",
        "Tableau",
        "Power BI",
        "Streamlit",
      ],
    },
    {
      title: "Tools & Collaboration",
      items: ["Git", "GitHub", "GitLab", "Jira", "Docker"],
    },
    {
      title: "AI-Assisted Development",
      items: [
        "Claude Code",
        "Codex",
        "Snowflake Cortex Code",
        "Databricks Genie Code",
        "Antigravity",
      ],
    },
  ],
  certifications: [
    {
      title: "Certifications",
      items: [
        {
          name: "Forward Program",
          issuer: "McKinsey.org",
          year: "2026",
          logo: "/mckinsey-logo.jpg",
          href: "https://www.credly.com/badges/c5fb0d30-43eb-4154-baaf-bd2b836a14b3/linked_in_profile",
        },
        {
          name: "Apache Airflow 3 Fundamentals",
          issuer: "Astronomer",
          year: "2025",
          logo: "/airflow-certification.png",
          href: "https://www.credly.com/badges/4896a94e-973f-4e18-918e-e33ab8ca1dc4/linked_in_profile",
        },
        {
          name: "IBM Data Engineering",
          issuer: "Coursera",
          year: "2025",
          logo: "/IBM-logo.png",
          href: "https://coursera.org/share/1361328f7b43dc2849680947c82c1fca",
        },
        {
          name: "IBM Data Warehouse Engineer",
          issuer: "Coursera",
          year: "2025",
          logo: "/IBM-logo.png",
          href: "https://www.coursera.org/share/2ffdcb38c5df39804a02ed382754d9ac",
        },
        {
          name: "Google Cloud Skill Badges",
          issuer: "Google",
          year: "2025",
          logo: "/google-cloud.png",
          href: "https://www.credly.com/users/rifkyramdhani/badges/credly",
        },
      ],
    },
    {
      title: "Courses",
      items: [
        {
          name: "Data Science: Machine Learning Specialization Bootcamp",
          issuer: "Rakamin Academy",
          year: "2022",
          logo: "/rakamin-logo.png",
          href: "https://drive.google.com/file/d/18NuVuKpKS8vh_c6-Z3yYwI7wPvzW4THy/view",
        },
        {
          name: "Data Visualization with Tableau",
          issuer: "HabisKerja",
          year: "2022",
          logo: "/habiskerja-logo.jpeg",
          href: "https://drive.google.com/file/d/1UqNRI2GEGkkpGgTXr3yFNlTprZEwA_1c/view",
        },
        {
          name: "Business Analyst: Mastering Excel and PowerBI",
          issuer: "HabisKerja",
          year: "2022",
          logo: "/habiskerja-logo.jpeg",
          href: "https://drive.google.com/file/d/1wCGCyspqT3ZBndc90aQGqwo3CMb_PO4D/view",
        },
        {
          name: "Basic Data Visualization",
          issuer: "Dicoding Academy",
          year: "2022",
          logo: "/dicoding-logo.png",
          href: "https://www.dicoding.com/certificates/07Z6GLW9RXQR",
        },
        {
          name: "Getting Started Programming with Python",
          issuer: "Dicoding Academy",
          year: "2022",
          logo: "/dicoding-logo.png",
          href: "https://www.dicoding.com/certificates/1RXYO4KK1PVM",
        },
        {
          name: "Machine Learning for Beginner",
          issuer: "Dicoding Academy",
          year: "2022",
          logo: "/dicoding-logo.png",
          href: "https://www.dicoding.com/certificates/2VX3Y6OQNPYQ",
        },
      ],
    },
  ],
  about: {
    description: [
      "I'm a Data Engineer at Insignia with 3+ years of experience building ETL/ELT pipelines, automating workflows in Python and optimizing SQL performance. I care about pipelines that run reliably without anyone watching them.",
      "Today I work on consulting projects for banking and automotive clients: a BigQuery-to-Snowflake migration proof of concept with dbt, Databricks lakehouse use cases, and an AWS Glue and Redshift optimization proposal. Before that, at the Bina Nusantara University IT Division, I worked with SQL Server, PostgreSQL, Azure Data Factory, Google BigQuery and Databricks.",
      "I hold an Apache Airflow certification and a Bachelor's degree in Information Systems from Bina Nusantara University, and I keep learning through hands-on projects.",
    ],
  },
  contact: {
    email: "rifkyramdhani@gmail.com",
    formAction: "https://formsubmit.co/rifkyramdhani@gmail.com",
  },
};
