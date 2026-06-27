# AI Student Tutor — Technical Architecture & Implementation Design

**Document Version:** 1.0  
**Target Platforms:** Mobile (iOS / Android) — Primary, Web — Secondary  
**Status:** Draft for Engineering Review  

---

## 1. Architecture Overview

The design is **mobile-first** — React Native delivers native iOS and Android apps from a single codebase — while the same component layer is reused to ship a fully working responsive web application.

The backend follows a **Modular Monolith** pattern for the core domain (Identity, Content, Assessment, Dashboards, Notifications) with independently deployable **Python microservices** for AI workloads (OCR, embeddings, video/voice generation, conversational tutoring). This gives the team monolith-simplicity for CRUD-heavy domain logic while keeping GPU/compute-intensive AI work isolated, independently scalable, and replaceable without touching the core system.

### 1.1 Design Principles

| Capability | Description |
|---|---|
| **Modular by Domain** | Each business capability (Student, Tutor, Principal, Admin, Content, Assessment) is a self-contained module with its own data boundary, API surface, and tests. |
| **Mobile-First, Web-Compatible** | One React Native + Expo codebase targets iOS, Android, and Web simultaneously, sharing 90%+ of UI and business logic. |
| **Horizontally Scalable** | Stateless API services behind a load balancer; AI microservices scale independently via container orchestration based on queue depth. |
| **AI Workloads Isolated** | Compute-heavy AI pipelines run as separate services so a spike in video generation never degrades core app responsiveness. |
| **Event-Driven Where It Matters** | Long-running AI jobs (video generation, OCR, verification) run asynchronously via a message queue, not in the request/response path. |
| **Cloud-Native on Azure** | Built on managed Azure services to minimize operational overhead. |

### 1.2 High-Level System Map

| Layer | Technology | Responsibility |
|---|---|---|
| **Client Layer** | React Native (Expo) — iOS, Android, Web | Student, Tutor, Principal, Super Admin experiences from one codebase. |
| **API Gateway Layer** | Azure API Management + Azure AD B2C | Single entry point, routing, rate limiting, authentication, and authorization. |
| **Application Layer** | .NET 8 Modular Monolith (core) + Python FastAPI (AI services) | Business logic, domain rules, and AI processing pipelines. |
| **Data & AI Infrastructure** | Azure SQL (production) / SQL Server (local), Blob Storage, Redis, Azure OpenAI, Cognitive Services | Persistence, caching, vector search, and AI model access. |

---

## 2. Technology Stack

### 2.1 Mobile & Web Client

| Concern | Technology | Purpose |
|---|---|---|
| **Framework** | React Native + Expo (TypeScript) | Single codebase compiling to iOS, Android, and Web. |
| **Navigation** | React Navigation | Stack, tab, and drawer navigation shared across all roles. |
| **State Management** | Redux Toolkit + RTK Query | Predictable global state and built-in API data caching/sync. |
| **UI Component Library** | Tamagui / React Native Paper | Shared, themeable component set. |
| **Voice Interaction** | Expo AV + Azure Speech SDK | Microphone capture, playback, and streaming speech-to-text/text-to-speech. |
| **Offline Support** | WatermelonDB / AsyncStorage + Sync Engine | Local caching of lessons and progress for low-connectivity regions. |
| **Push Notifications** | Expo Notifications + Azure Notification Hubs | Cross-platform push for approvals, feedback, and reminders. |

### 2.2 Backend — Core Application (.NET 8 Modular Monolith)

| Concern | Technology | Purpose |
|---|---|---|
| **API Style** | ASP.NET Core Minimal APIs / Controllers | RESTful APIs, versioned per module. |
| **Architecture Pattern** | Clean Architecture + MediatR (CQRS) | Separation of commands/queries. |
| **ORM** | Entity Framework Core | Code-first migrations per module schema. |
| **Authentication** | Azure AD B2C + JWT | Role-based access for Student, Tutor, Principal, Super Admin. |
| **Real-Time** | SignalR | Live notification delivery to dashboards. |
| **Background Jobs** | Hangfire / Azure Functions | Scheduled analytics rollups, report generation, reminder pushes. |

### 2.3 Backend — AI Services (Python FastAPI Microservices)

| Concern | Technology | Purpose |
|---|---|---|
| **API Framework** | FastAPI | Async, high-throughput AI service endpoints. |
| **OCR & Handwriting** | Azure Document Intelligence + GPT-4o Vision | Reads handwritten subjective answers and diagrams. |
| **Conversational AI Tutor** | Azure OpenAI (GPT-4o) + LangChain/LangGraph | Context-aware, agentic conversational tutoring with memory. |
| **Embeddings & RAG** | Azure OpenAI Embeddings + ChromaDB / Azure AI Search | Knowledge base construction from uploaded PDFs for grounded lesson generation. |
| **Voice (STT/TTS)** | Azure Speech Services | Regional accent and multi-language speech-to-text and text-to-speech. |
| **Video Generation** | Synthesia API / Azure AI Video Indexer + custom rendering pipeline | Automated lesson video generation with narration. |
| **Task Queue** | Celery + Redis / Azure Service Bus | Orchestrates long-running AI jobs asynchronously. |

### 2.4 Data & Infrastructure

| Concern | Technology | Purpose |
|---|---|---|
| **Relational Data** | Azure SQL Database (production) / SQL Server (local dev) | Users, roles, enrollments, assessments, chat history, notifications, analytics — ALL data in one database. |
| **File / Media Storage** | Azure Blob Storage + Azure CDN | PDFs, generated videos, audio narration, uploaded answer images. |
| **Vector Store** | Azure AI Search / ChromaDB | Semantic search over course content for RAG-based lesson generation. |
| **File / Media Storage** | Azure Blob Storage + Azure CDN | PDFs, generated videos, audio narration, uploaded answer images. |
| **Caching** | Azure Cache for Redis | Session state, hot dashboard queries, rate limiting. |
| **Message Queue** | Azure Service Bus | Decouples core app from AI job processing. |
| **Containerization** | Docker + Azure Kubernetes Service (AKS) | Independent scaling of core API and each AI microservice. |
| **CI/CD** | GitHub Actions + Azure DevOps Pipelines | Automated build, test, and deployment per module. |
| **Observability** | Azure Monitor + Application Insights + Grafana | Centralized logging, tracing, and alerting across all services. |

---

## 3. Modular Application Design

### 3.1 Client-Side Module Map (React Native)

```
/app
  /modules
    /auth          - Login, registration, role-based routing
    /student
      /dashboard        - Progress, streak, gamification widgets
      /learning-journey - Subject > Chapter > Topic flow, voice tutor UI
      /assessments      - Mock tests, final tests, subjective upload
    /tutor
      /dashboard        - Assigned students, activity, AI analytics
      /content-review   - Approve / Reject / Modify content queue
      /notifications    - Approval & action center
    /principal
      /dashboard        - Institution-wide student & tutor visibility
      /notifications    - Approval & escalation center
    /super-admin
      /dashboard        - Platform-wide analytics & user management
      /notifications    - Top-level approval center
    /shared
      /components       - Buttons, cards, charts (shared design system)
      /voice-engine     - Mic capture, STT/TTS playback wrapper
      /api-client       - RTK Query slices per backend module
      /navigation       - Role-based stack/tab navigators
      /store            - Redux store, slices per module
```

### 3.2 Backend Module Map (.NET 8 Modular Monolith)

```
/src
  /Modules
    /Identity       - Auth, roles, JWT issuance, Azure AD B2C integration
    /Students       - Profiles, registration, learning preferences
    /Tutors         - Registration, verification status, matching
    /Content        - Lessons, videos, PDFs metadata, versioning
    /Assessment     - MCQ/subjective engine, scoring, mock & final tests
    /Analytics      - Time-spent, interest, retention aggregation
    /Notifications  - Approval queues per role, escalation routing
    /Reporting      - Student/Tutor/Principal/SuperAdmin reports
  /Shared
    /Kernel         - Domain primitives, base entities, result types
    /Contracts      - DTOs shared across modules and API
  /Api
    /Controllers    - Thin HTTP layer per module, versioned routes
  /Infrastructure
    /Persistence    - EF Core DbContexts, migrations per module
    /Messaging      - Service Bus publishers/consumers
```

### 3.3 AI Services Module Map (Python FastAPI)

```
/ai-services
  /content-pipeline
    /pdf-extraction      - Text & structure extraction from uploads
    /embedding-service   - Chunking + vector embedding generation
    /lesson-generator    - Summaries, explanations, lesson plans
  /video-service
    /script-generator    - Converts lesson content to video script
    /narration           - TTS voice generation, regional accents
    /video-renderer      - Final video assembly & encoding
  /tutor-agent
    /conversation-engine - LangGraph agent, context memory
    /voice-interface     - STT input, TTS response streaming
  /assessment-ai
    /handwriting-ocr     - Subjective answer reading
    /diagram-analysis    - Diagram understanding & scoring
    /auto-grader         - Score generation, rationale
  /verification-agent
    /document-checker    - Tutor qualification document validation
  /shared
    /azure-clients       - OpenAI, Speech, Doc Intelligence wrappers
    /queue-consumers     - Service Bus job handlers
```

---

## 4. System Architecture Flows

### 4.1 Synchronous Request Flow (e.g. Dashboard Load)

1. Client (React Native / Web) sends authenticated request
2. Azure API Management validates JWT & routes to .NET Modular Monolith
3. Relevant Module Handler (MediatR) processes query
4. EF Core reads from Azure SQL / Redis cache
5. Response serialized and returned to client

### 4.2 Asynchronous AI Pipeline Flow (e.g. PDF → Lesson + Video)

1. Admin uploads PDF via Content Module API
2. Content Module stores file in Blob Storage, publishes job to Azure Service Bus
3. AI Content Pipeline Service consumes job: extract → embed → generate lesson
4. AI Video Service consumes follow-up job: script → narration → render
5. Generated assets written back to Blob Storage; metadata saved via Content Module API
6. Notification Module pushes "Pending Approval" alert to assigned Tutor via SignalR
7. Tutor reviews in-app; Approve/Reject/Modify call updates Content Module
8. On Approval, content status flips to Published and becomes visible to Students

### 4.3 Voice-Based Tutoring Flow

1. Student taps mic in app; Expo AV streams audio
2. Audio streamed to Tutor Agent Service via WebSocket
3. Azure Speech Services converts speech to text in real time
4. LangGraph agent processes query with conversation memory + RAG context
5. Azure OpenAI generates contextual, personalized response
6. Azure Speech Services converts response to speech (regional accent)
7. Audio streamed back to client for playback

---

## 5. Scalability & Deployment Strategy

### 5.1 Horizontal Scalability

| Capability | Description |
|---|---|
| **Core API** | Stateless .NET services run in AKS pods behind a load balancer; auto-scale on CPU/request volume. |
| **AI Microservices** | Each AI service (video, OCR, embeddings, tutor agent) scales independently based on Service Bus queue depth. |
| **Database** | Azure SQL with read replicas for reporting/analytics queries. |
| **Caching** | Redis absorbs repeated dashboard/report reads, reducing database load during peak usage. |
| **CDN** | Generated videos and static assets served via Azure CDN, keeping media delivery off the application servers. |

### 5.2 Deployment Topology

| Environment | Topology | Purpose |
|---|---|---|
| **Dev** | Single AKS namespace, shared SQL instances | Fast iteration, feature branches deployed via GitHub Actions |
| **Staging** | Mirrors production topology at reduced scale | Pre-release validation, load testing |
| **Production** | Multi-zone AKS, geo-redundant storage, autoscaled AI pods | High availability, regional failover |

### 5.3 Module Independence & Team Scalability

- Each module maps to one owner or one agent — separate engineers or small squads can own a module end-to-end (e.g. Assessment Module client + API + AI grading service).
- New modules (e.g. Phase 2 'Parent Dashboard') plug in without touching existing module code.
- Each module has its own test suite, enabling CI to run only affected module tests on PRs.
- AI services can be upgraded or swapped without redeploying the core monolith.

---

## 6. Security & Compliance

| Capability | Description |
|---|---|
| **Authentication** | Azure AD B2C with role claims (Student, Tutor, Principal, Super Admin) embedded in JWT. |
| **Authorization** | Policy-based authorization per module endpoint, enforced centrally via API Management. |
| **Data Encryption** | TLS 1.2+ in transit; Azure Storage Service Encryption and Always Encrypted columns for sensitive fields at rest. |
| **Child Data Protection** | Student PII minimized in logs; access scoped strictly by assignment. |
| **Audit Logging** | All approval actions (content, tutor verification, escalations) logged immutably for institutional accountability. |
| **Document Verification** | AI Verification Agent outputs are advisory; final tutor approval always requires human sign-off. |

---

## 7. Implementation Roadmap

| Phase | Timeline | Scope |
|---|---|---|
| **Phase 1 — Foundation** | Weeks 1–6 | Identity Module, role-based auth, navigation shell (mobile + web), registration flows for all 4 roles, core dashboards with sample data. |
| **Phase 2 — Content & Assessment Core** | Weeks 7–12 | Admin PDF upload → AI extraction → lesson generation, tutor content validation workflow (Approve/Reject/Modify), objective assessment engine (MCQ, fill-in-blank, match-the-following). |
| **Phase 3 — AI Tutor & Voice** | Weeks 13–18 | Voice-based conversational tutor (STT/TTS + LangGraph agent), AI video generation pipeline, subjective answer OCR & AI evaluation. |
| **Phase 4 — Analytics, Notifications & Governance** | Weeks 19–22 | AI Analytics Engine (interest, time spent, retention), Notification & Approval Centers for Tutor/Principal/Super Admin, reporting system across all four roles. |
| **Phase 5 — Hardening & Launch** | Weeks 23–26 | Load testing, security review, AKS production topology, single-institution pilot rollout. |
