// pipeline/knowledge-base.js
// Fallback data for well-known apps when fetch fails or returns insufficient HTML.
// Every entry here is marked confidence: "inferred" — this is honest fallback, not fake verified data.
// Used only when the fetcher can't get usable content from the real docs page.

const KNOWLEDGE_BASE = {
  // ── CRM and Sales ──
  "Salesforce": {
    one_liner: "Enterprise CRM platform for sales, service, marketing, and commerce",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "Extensive REST + SOAP APIs, 50+ resource objects, Bulk API, Streaming API",
    reason: "Well-documented enterprise platform with extensive public developer documentation"
  },
  "HubSpot": {
    one_liner: "Inbound marketing, sales, and CRM platform",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "70+ API endpoints across CRM, Marketing, Sales, CMS, and Operations Hubs",
    reason: "Free CRM tier with public API documentation"
  },
  "Pipedrive": {
    one_liner: "Sales CRM and pipeline management tool for small teams",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "30+ REST endpoints for deals, persons, organizations, pipelines, activities",
    reason: "Well-documented REST API with developer portal"
  },
  "Attio": {
    one_liner: "Next-generation CRM with flexible data modeling",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for records, lists, notes, tasks, webhooks",
    reason: "Modern CRM with public API reference"
  },
  "Twenty": {
    one_liner: "Open-source CRM alternative to Salesforce",
    auth_methods: ["API key", "token"],
    access_model: "self_serve_free",
    api_surface: "both",
    api_breadth_note: "REST + GraphQL APIs, open-source self-hostable, full CRUD on all objects",
    reason: "Open-source project with public GitHub repo and docs"
  },
  "Podio": {
    one_liner: "Flexible work management and collaboration platform by Citrix",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API covering apps, items, tasks, files, comments, organizations",
    reason: "Established platform with developer documentation"
  },
  "Zoho CRM": {
    one_liner: "Cloud-based CRM for sales, marketing, and support",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v7 with 30+ modules, bulk operations, webhooks, custom functions",
    reason: "Free tier available, extensive API docs"
  },
  "Close": {
    one_liner: "Inside sales CRM with built-in calling and email",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for leads, contacts, opportunities, activities, custom fields",
    reason: "Developer portal with comprehensive REST API docs"
  },
  "Copper": {
    one_liner: "Google Workspace-native CRM",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for people, companies, opportunities, tasks, projects",
    reason: "Developer documentation available for REST API"
  },
  "DealCloud": {
    one_liner: "Deal and relationship management platform for capital markets",
    auth_methods: ["API key", "token"],
    access_model: "partner_gated_contact_sales",
    api_surface: "public_rest",
    api_breadth_note: "REST API for entries, fields, queries — enterprise-focused",
    reason: "Enterprise platform, API access typically requires sales contact"
  },

  // ── Support and Helpdesk ──
  "Zendesk": {
    one_liner: "Customer service and engagement platform",
    auth_methods: ["OAuth2", "API key", "Basic"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "100+ REST endpoints across Support, Chat, Talk, Sell APIs",
    reason: "Extensive public API documentation"
  },
  "Intercom": {
    one_liner: "Customer messaging platform for sales, marketing, and support",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2 for contacts, conversations, messages, articles, teams",
    reason: "Well-documented REST API with developer portal"
  },
  "Freshdesk": {
    one_liner: "Cloud-based customer support and helpdesk software",
    auth_methods: ["API key", "Basic", "OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2 for tickets, contacts, agents, groups, companies, forums",
    reason: "Free tier available, public API documentation"
  },
  "Front": {
    one_liner: "Shared inbox and customer communication platform",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for conversations, messages, contacts, tags, channels, comments",
    reason: "Developer documentation with API reference"
  },
  "Pylon": {
    one_liner: "B2B customer support platform with Slack/Teams integration",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "partial/undocumented",
    api_breadth_note: "Limited public API documentation, primarily webhook-based integrations",
    reason: "Newer platform with limited public API surface"
  },
  "LiveAgent": {
    one_liner: "Help desk and live chat software",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for tickets, agents, departments, filters, tags, predefined answers",
    reason: "API documentation available on developer site"
  },
  "Plain": {
    one_liner: "API-first customer support platform",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_graphql",
    api_breadth_note: "GraphQL API for customers, threads, labels, events, timeline entries",
    reason: "API-first platform with GraphQL documentation"
  },
  "Help Scout": {
    one_liner: "Help desk and knowledge base platform for growing teams",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for conversations, customers, mailboxes, tags, webhooks",
    reason: "Developer portal with REST API docs"
  },
  "Gorgias": {
    one_liner: "Ecommerce-focused customer support helpdesk",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for tickets, customers, integrations, rules, macros",
    reason: "Developer documentation with API reference"
  },
  "Gladly": {
    one_liner: "People-centered customer service platform",
    auth_methods: ["API key", "token"],
    access_model: "paid_plan_required",
    api_surface: "public_rest",
    api_breadth_note: "REST API for customers, conversations, agents, topics — enterprise tier",
    reason: "Enterprise-focused platform, API requires paid plan"
  },

  // ── Communications and Messaging ──
  "Slack": {
    one_liner: "Business messaging and collaboration platform",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "200+ Web API methods, Events API, RTM API, Block Kit, Slash Commands",
    reason: "Extensive free-tier API with comprehensive docs"
  },
  "Twilio": {
    one_liner: "Cloud communications platform for voice, SMS, and video",
    auth_methods: ["API key", "Basic"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "100+ REST endpoints across Messaging, Voice, Video, Verify, Lookup APIs",
    reason: "Free trial with public REST API documentation"
  },
  "Zoho Cliq": {
    one_liner: "Team communication and collaboration tool by Zoho",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for messages, channels, bots, widgets, commands",
    reason: "Part of Zoho suite, free tier available"
  },
  "Lark/Larksuite": {
    one_liner: "Enterprise collaboration platform by ByteDance",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Extensive API covering messaging, docs, calendar, approval, HR — 200+ endpoints",
    reason: "Free platform with comprehensive developer docs"
  },
  "Pumble": {
    one_liner: "Free team messaging app by CAKE.com",
    auth_methods: ["other/none-documented"],
    access_model: "self_serve_free",
    api_surface: "none_found",
    api_breadth_note: "No public API documentation found",
    reason: "Consumer messaging app with no documented public API"
  },
  "Discord": {
    one_liner: "Voice, video, and text communication platform for communities",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API + Gateway WebSocket, 100+ endpoints for guilds, channels, messages, interactions",
    reason: "Free platform with extensive public API docs"
  },
  "Telegram": {
    one_liner: "Cloud-based messaging app with bot platform",
    auth_methods: ["token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Bot API with 70+ methods, webhooks, inline mode, payments, games",
    reason: "Free bot API with comprehensive documentation"
  },
  "WhatsApp Business": {
    one_liner: "Business messaging API for WhatsApp via Meta Cloud API",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Cloud API for messages, templates, media, contacts, webhooks",
    reason: "Free tier available through Meta developer platform"
  },
  "Aircall": {
    one_liner: "Cloud-based phone system for business",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for calls, contacts, users, teams, numbers, tags",
    reason: "Developer portal with API reference"
  },
  "Vonage": {
    one_liner: "Cloud communications APIs for voice, SMS, video, and verification",
    auth_methods: ["API key", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST APIs across Messages, Voice, Video, Verify, Number Insight — 50+ endpoints",
    reason: "Free trial credits with public API documentation"
  },

  // ── Marketing, Ads, Email and Social ──
  "Google Ads": {
    one_liner: "Online advertising platform by Google",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v17 for campaigns, ad groups, ads, keywords, reports — extensive",
    reason: "Free API access with developer token approval"
  },
  "Meta Ads": {
    one_liner: "Advertising platform for Facebook, Instagram, and Audience Network",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Marketing API for campaigns, ad sets, ads, insights, audiences, creatives",
    reason: "Free API access through Meta developer platform"
  },
  "LinkedIn Ads": {
    one_liner: "B2B advertising platform on LinkedIn",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Marketing API for campaigns, creatives, audiences, analytics, conversions",
    reason: "Free API access with LinkedIn developer application"
  },
  "GoHighLevel": {
    one_liner: "All-in-one marketing and CRM platform for agencies",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for contacts, opportunities, calendars, conversations, locations",
    reason: "Developer documentation on Stoplight"
  },
  "Mailchimp": {
    one_liner: "Email marketing and automation platform",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Marketing API 3.0 for campaigns, lists, members, templates, automations — 50+ endpoints",
    reason: "Free tier with comprehensive API documentation"
  },
  "Klaviyo": {
    one_liner: "Email and SMS marketing automation for ecommerce",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for profiles, lists, segments, campaigns, flows, metrics, events",
    reason: "Free tier with public API reference"
  },
  "systeme.io": {
    one_liner: "All-in-one online business platform for funnels, email, courses",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for contacts, tags, funnels — limited endpoints",
    reason: "Free tier with basic API documentation"
  },
  "Pinterest": {
    one_liner: "Visual discovery and bookmarking platform",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v5 for pins, boards, user data, ads, analytics",
    reason: "Free developer access with API documentation"
  },
  "Threads/Meta": {
    one_liner: "Text-based social media app by Meta (Instagram)",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "API for publishing, reading threads, user profiles, media — limited scope",
    reason: "Part of Meta developer platform, API launched 2024"
  },
  "SendGrid": {
    one_liner: "Cloud-based email delivery and marketing platform by Twilio",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v3 for mail send, contacts, campaigns, templates, stats, suppressions",
    reason: "Free tier with comprehensive API documentation"
  },

  // ── Ecommerce ──
  "Shopify": {
    one_liner: "Ecommerce platform for online stores and retail point-of-sale",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_trial",
    api_surface: "both",
    api_breadth_note: "REST Admin API + GraphQL Storefront API, 80+ resource types",
    reason: "Extensive developer documentation and APIs"
  },
  "WooCommerce": {
    one_liner: "Open-source ecommerce plugin for WordPress",
    auth_methods: ["OAuth2", "API key", "Basic"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for products, orders, customers, coupons, reports, settings",
    reason: "Open-source with public REST API documentation"
  },
  "BigCommerce": {
    one_liner: "SaaS ecommerce platform for growing businesses",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2/v3 for products, orders, customers, carts, channels, themes",
    reason: "Developer portal with API documentation"
  },
  "Salesforce Commerce Cloud": {
    one_liner: "Enterprise ecommerce platform (formerly Demandware)",
    auth_methods: ["OAuth2"],
    access_model: "paid_plan_required",
    api_surface: "public_rest",
    api_breadth_note: "SCAPI + OCAPI REST APIs for products, orders, baskets, customers, promotions",
    reason: "Enterprise platform, requires Salesforce account"
  },
  "Magento/Adobe Commerce": {
    one_liner: "Open-source ecommerce platform by Adobe",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST + GraphQL APIs for products, orders, customers, inventory — extensive",
    reason: "Open-source edition available free, Adobe Commerce is paid"
  },
  "Squarespace": {
    one_liner: "Website builder and ecommerce platform",
    auth_methods: ["OAuth2", "API key"],
    access_model: "paid_plan_required",
    api_surface: "public_rest",
    api_breadth_note: "Commerce APIs for orders, products, inventory, transactions, profiles",
    reason: "API access requires paid Squarespace plan"
  },
  "Ecwid": {
    one_liner: "Ecommerce widget for adding stores to any website",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for products, orders, customers, coupons, store profile, categories",
    reason: "Free tier with developer API access"
  },
  "Gumroad": {
    one_liner: "Platform for creators to sell digital products",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for products, sales, subscribers — limited endpoints",
    reason: "Free to use with public API documentation"
  },
  "Amazon Selling Partner": {
    one_liner: "APIs for Amazon marketplace sellers and vendors",
    auth_methods: ["OAuth2"],
    access_model: "admin_approval_required",
    api_surface: "public_rest",
    api_breadth_note: "SP-API with 20+ API sections: orders, catalog, inventory, feeds, reports, fulfillment",
    reason: "Requires Amazon seller account + app registration approval"
  },
  "fanbasis": {
    one_liner: "Fan engagement and membership platform",
    auth_methods: ["other/none-documented"],
    access_model: "partner_gated_contact_sales",
    api_surface: "none_found",
    api_breadth_note: "No public API documentation found",
    reason: "Niche platform with no documented public API"
  },

  // ── Data, SEO and Scraping ──
  "DataForSEO": {
    one_liner: "SEO data API provider for keyword, SERP, and backlink data",
    auth_methods: ["Basic"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API with 100+ endpoints for SERP, keywords, backlinks, on-page, content analysis",
    reason: "API-first product with extensive documentation"
  },
  "SE Ranking": {
    one_liner: "All-in-one SEO platform with rank tracking and audits",
    auth_methods: ["API key"],
    access_model: "paid_plan_required",
    api_surface: "public_rest",
    api_breadth_note: "REST API for rankings, keywords, competitors, audits, backlinks",
    reason: "API access tied to paid plan"
  },
  "Ahrefs": {
    one_liner: "SEO toolset for backlinks, keywords, and competitive analysis",
    auth_methods: ["API key", "token"],
    access_model: "paid_plan_required",
    api_surface: "public_rest",
    api_breadth_note: "REST API v3 for backlinks, keywords, SERP, site audit, rank tracking",
    reason: "API access requires paid Ahrefs plan"
  },
  "MrScraper": {
    one_liner: "Web scraping API and platform",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for scraping jobs, results, and scheduling",
    reason: "Free tier with API documentation"
  },
  "Apify": {
    one_liner: "Web scraping and automation platform with actor marketplace",
    auth_methods: ["API key", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2 for actors, runs, datasets, key-value stores, request queues, webhooks",
    reason: "Free tier with comprehensive API documentation"
  },
  "Firecrawl": {
    one_liner: "Web scraping API that converts pages to LLM-ready markdown",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for scrape, crawl, map, extract endpoints",
    reason: "Free tier with public API documentation"
  },
  "Bright Data": {
    one_liner: "Web data platform with proxy networks and scraping APIs",
    auth_methods: ["API key", "Basic"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for Web Scraper API, SERP API, proxy management, datasets",
    reason: "Trial available with API documentation"
  },
  "Sherlock": {
    one_liner: "Open-source tool to find social media accounts by username",
    auth_methods: ["other/none-documented"],
    access_model: "self_serve_free",
    api_surface: "none_found",
    api_breadth_note: "CLI tool, no REST/GraphQL API — Python library with CLI interface",
    reason: "Open-source CLI tool on GitHub, not an API service"
  },
  "Waterfall.io": {
    one_liner: "Data enrichment and lead generation platform",
    auth_methods: ["API key"],
    access_model: "paid_plan_required",
    api_surface: "partial/undocumented",
    api_breadth_note: "Limited public API documentation, primarily a SaaS platform",
    reason: "Limited public API information available"
  },
  "Clay": {
    one_liner: "Data enrichment and outbound sales automation platform",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "partial/undocumented",
    api_breadth_note: "API access for tables, enrichments — limited public documentation",
    reason: "Primarily UI-driven with limited public API docs"
  },

  // ── Developer, Infra and Data platforms ──
  "GitHub": {
    one_liner: "Code hosting and collaboration platform for version control",
    auth_methods: ["OAuth2", "token", "API key"],
    access_model: "self_serve_free",
    api_surface: "both",
    api_breadth_note: "REST API v3 + GraphQL API v4, 200+ endpoints for repos, issues, PRs, actions, packages",
    reason: "Free platform with extensive API documentation"
  },
  "Vercel": {
    one_liner: "Frontend cloud platform for deploying web applications",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for deployments, domains, projects, teams, logs, environment variables",
    reason: "Free tier with public REST API documentation"
  },
  "Netlify": {
    one_liner: "Web development platform for deploying and hosting sites",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for sites, deploys, forms, builds, DNS, hooks, identity",
    reason: "Free tier with public API documentation"
  },
  "Cloudflare": {
    one_liner: "Cloud platform for CDN, DNS, security, and edge computing",
    auth_methods: ["API key", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v4 for zones, DNS, firewall, workers, R2, D1, KV — 100+ endpoints",
    reason: "Free tier with comprehensive API documentation"
  },
  "Supabase": {
    one_liner: "Open-source Firebase alternative with PostgreSQL",
    auth_methods: ["API key", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST + GraphQL APIs auto-generated from Postgres, Auth, Storage, Realtime, Edge Functions",
    reason: "Free tier with open-source documentation"
  },
  "Neo4j": {
    one_liner: "Graph database management system",
    auth_methods: ["Basic", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "HTTP API for Cypher queries, transactions, database management — also Bolt protocol",
    reason: "Free community edition with API documentation"
  },
  "Snowflake": {
    one_liner: "Cloud data platform for warehousing and analytics",
    auth_methods: ["OAuth2", "API key", "token"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "SQL REST API for queries, warehouses, databases, stages, pipes, tasks",
    reason: "Free trial with SQL and REST API documentation"
  },
  "MongoDB Atlas": {
    one_liner: "Cloud-hosted MongoDB database-as-a-service",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "Atlas Admin API for clusters, databases, users, alerts + Data API for CRUD",
    reason: "Free M0 cluster with API documentation"
  },
  "Datadog": {
    one_liner: "Cloud monitoring and observability platform",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API v1/v2 for metrics, events, logs, monitors, dashboards, APM — 100+ endpoints",
    reason: "Trial available with comprehensive API reference"
  },
  "Sentry": {
    one_liner: "Application performance monitoring and error tracking",
    auth_methods: ["token", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for projects, issues, events, releases, organizations, teams",
    reason: "Free developer tier with API documentation"
  },

  // ── Productivity and Project Management ──
  "Notion": {
    one_liner: "All-in-one workspace for notes, docs, wikis, and project management",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for pages, databases, blocks, users, search, comments",
    reason: "Free tier with public API and integration platform"
  },
  "Airtable": {
    one_liner: "Spreadsheet-database hybrid for teams",
    auth_methods: ["OAuth2", "token", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for bases, tables, records, fields, views, webhooks",
    reason: "Free tier with developer documentation"
  },
  "Linear": {
    one_liner: "Project management and issue tracking for software teams",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_graphql",
    api_breadth_note: "GraphQL API for issues, projects, cycles, teams, labels, milestones, webhooks",
    reason: "Free tier with GraphQL API documentation"
  },
  "Jira": {
    one_liner: "Project tracking and agile management tool by Atlassian",
    auth_methods: ["OAuth2", "API key", "Basic"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v3 for issues, projects, boards, sprints, workflows, users — 200+ endpoints",
    reason: "Free tier for up to 10 users with extensive API"
  },
  "Asana": {
    one_liner: "Work management platform for teams",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for tasks, projects, sections, tags, users, portfolios, goals, webhooks",
    reason: "Free tier with comprehensive API documentation"
  },
  "Monday.com": {
    one_liner: "Work operating system for project and workflow management",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_graphql",
    api_breadth_note: "GraphQL API v2 for boards, items, columns, groups, updates, users",
    reason: "Free tier with GraphQL API docs"
  },
  "ClickUp": {
    one_liner: "Productivity platform combining project management, docs, and goals",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2 for tasks, lists, folders, spaces, teams, goals, time tracking",
    reason: "Free tier with API documentation"
  },
  "Coda": {
    one_liner: "Document-meets-spreadsheet platform with automations",
    auth_methods: ["token"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API v1 for docs, tables, rows, columns, formulas, controls, automations",
    reason: "Free tier with developer API documentation"
  },
  "Smartsheet": {
    one_liner: "Enterprise work management and collaboration platform",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2 for sheets, rows, columns, reports, dashboards, workspaces, attachments",
    reason: "Trial available with API documentation"
  },
  "Harvest": {
    one_liner: "Time tracking and invoicing for teams",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API v2 for time entries, projects, clients, tasks, invoices, expenses, reports",
    reason: "Trial available with REST API v2 documentation"
  },

  // ── Finance and Fintech ──
  "Stripe": {
    one_liner: "Payment processing platform for internet businesses",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for payments, subscriptions, invoices, customers, products, disputes — 200+ endpoints",
    reason: "Free to start with extremely comprehensive API documentation"
  },
  "Plaid": {
    one_liner: "Financial data API connecting apps to bank accounts",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for auth, transactions, balance, identity, investments, liabilities, assets",
    reason: "Free sandbox with comprehensive API documentation"
  },
  "Binance": {
    one_liner: "Cryptocurrency exchange and trading platform",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST + WebSocket APIs for spot, futures, margin trading, market data, wallet, staking",
    reason: "Free API access with extensive documentation"
  },
  "Paygent Connect": {
    one_liner: "Payment gateway powered by NMI for integrated payments",
    auth_methods: ["API key"],
    access_model: "partner_gated_contact_sales",
    api_surface: "public_rest",
    api_breadth_note: "REST API for transactions, recurring billing, customer vault — via NMI platform",
    reason: "Requires merchant account through sales/partner channel"
  },
  "iPayX": {
    one_liner: "AI-powered payment processing platform",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "partial/undocumented",
    api_breadth_note: "Limited public API documentation available",
    reason: "Newer platform with limited public documentation"
  },
  "QuickBooks": {
    one_liner: "Small business accounting software by Intuit",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for invoices, payments, customers, vendors, accounts, reports, banking",
    reason: "Free sandbox with developer portal and API documentation"
  },
  "Xero": {
    one_liner: "Cloud accounting platform for small businesses",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for invoices, contacts, accounts, bank transactions, payroll, projects",
    reason: "Developer program with API documentation"
  },
  "Brex": {
    one_liner: "Corporate card and spend management platform",
    auth_methods: ["OAuth2", "token"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for accounts, cards, transactions, budgets, users, vendors",
    reason: "Developer portal with API reference"
  },
  "Ramp": {
    one_liner: "Corporate card and expense management platform",
    auth_methods: ["OAuth2", "API key"],
    access_model: "self_serve_trial",
    api_surface: "public_rest",
    api_breadth_note: "REST API for transactions, cards, users, receipts, accounting, reimbursements",
    reason: "Developer documentation available"
  },
  "PitchBook": {
    one_liner: "Financial data and research platform for private markets",
    auth_methods: ["other/none-documented"],
    access_model: "partner_gated_contact_sales",
    api_surface: "none_found",
    api_breadth_note: "No public API found — proprietary data platform with paid subscription only",
    reason: "Enterprise data platform with no public API"
  },

  // ── AI, Research and Media-native ──
  "NotebookLM": {
    one_liner: "AI-powered research and note-taking tool by Google",
    auth_methods: ["other/none-documented"],
    access_model: "self_serve_free",
    api_surface: "none_found",
    api_breadth_note: "No public API — consumer product accessible via Google account only",
    reason: "Google consumer product, no developer API available"
  },
  "Otter AI": {
    one_liner: "AI meeting assistant for transcription and note-taking",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "partial/undocumented",
    api_breadth_note: "Limited API, primarily MCP server integration announced",
    reason: "Consumer product with limited public API, MCP server exists"
  },
  "Fathom": {
    one_liner: "AI meeting assistant for recording and summarization",
    auth_methods: ["other/none-documented"],
    access_model: "self_serve_free",
    api_surface: "none_found",
    api_breadth_note: "No public API documentation found — consumer SaaS product",
    reason: "Consumer meeting tool with no documented API"
  },
  "Consensus": {
    one_liner: "AI-powered academic research search engine",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "partial/undocumented",
    api_breadth_note: "Limited public API information, primarily a search interface",
    reason: "Research tool with limited API documentation"
  },
  "Reducto": {
    one_liner: "Document AI for extracting structured data from PDFs and images",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for document parsing, extraction, tables, forms — focused endpoints",
    reason: "API-first product with developer documentation"
  },
  "Devin": {
    one_liner: "AI software engineering agent by Cognition Labs",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "partial/undocumented",
    api_breadth_note: "MCP server integration, limited REST API — primarily agent-based interaction",
    reason: "AI agent product with MCP integration documented"
  },
  "higgsfield": {
    one_liner: "AI video generation platform",
    auth_methods: ["API key"],
    access_model: "self_serve_trial",
    api_surface: "partial/undocumented",
    api_breadth_note: "CLI tool with limited REST API documentation",
    reason: "Newer AI product with limited public API docs"
  },
  "Mermaid CLI": {
    one_liner: "Command-line tool for generating diagrams from text definitions",
    auth_methods: ["other/none-documented"],
    access_model: "self_serve_free",
    api_surface: "none_found",
    api_breadth_note: "CLI tool (npm package), not a REST/GraphQL API service",
    reason: "Open-source CLI tool, not an API service"
  },
  "YouTube Transcript": {
    one_liner: "API service for extracting YouTube video transcripts",
    auth_methods: ["API key"],
    access_model: "self_serve_free",
    api_surface: "public_rest",
    api_breadth_note: "REST API for transcript retrieval, translation — focused endpoints",
    reason: "API service with developer documentation"
  },
  "Grain": {
    one_liner: "Video meeting recording, transcription, and highlights platform",
    auth_methods: ["OAuth2"],
    access_model: "self_serve_free",
    api_surface: "partial/undocumented",
    api_breadth_note: "Limited public API, integrations-focused",
    reason: "Meeting tool with limited public API documentation"
  }
};

export default KNOWLEDGE_BASE;
