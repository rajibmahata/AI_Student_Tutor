# AI Student Tutor — Implementation Timeline, Effort & Investment Estimate

**Document Version:** 1.0  
**Delivery Model:** Solo Founder-Developer, AI-Assisted ("Vibe Coding")  
**Pilot Scale:** 1 Institution, ~500 Students  
**Developer Rate:** $15 / hour  

---

## 1. Overview

This document translates the Technical Architecture into a phase-wise implementation timeline, effort estimate, and full investment picture — covering one-time development cost, one-time environment setup cost, and ongoing monthly recurring cost after launch.

### 1.1 Cost Categories

| Category | What It Covers | When It's Paid |
|---|---|---|
| **Development Cost** | Solo developer hours (design, coding, testing, AI-assisted implementation) across all 5 phases. | One-time, spread across the build timeline. |
| **Environment Cost** | Cloud infrastructure setup and configuration for Dev, Staging, and Production environments. | One-time setup + ongoing (shown separately). |
| **Recurring Monthly Cost** | Steady-state cloud hosting + LLM/AI API usage + dev-tool subscriptions after launch. | Ongoing, monthly, post-launch. |

---

## 2. Phase-Wise Timeline & Effort

Effort is shown in person-hours at an average solo throughput of approximately 35 effective hours per week.

### Phase 1 — Foundation

Identity & role-based auth, navigation shell (mobile + web), registration flows for all four roles, core dashboards wired to sample data.

| Workstream | Estimated Hours |
|---|---|
| Identity Module + Azure AD B2C integration | 35 |
| Navigation shell (React Native + Expo, mobile & web) | 30 |
| Student / Tutor / Principal / Super Admin registration flows | 45 |
| Base dashboards (sample data, UI shell per role) | 40 |
| Environment setup (Dev), CI/CD pipeline bootstrap | 25 |
| **Total — Phase 1** | **175** |

Approx. 5 weeks solo.

### Phase 2 — Content & Assessment Core

Admin PDF upload through AI extraction and lesson generation, tutor content validation workflow, and the objective assessment engine.

| Workstream | Estimated Hours |
|---|---|
| Content Module (upload, storage, metadata, versioning) | 35 |
| AI pipeline: PDF extraction → embeddings → lesson generation | 60 |
| Tutor content validation workflow (Approve/Reject/Modify) | 35 |
| Objective assessment engine (MCQ, fill-in-blank, match-the-following) | 50 |
| Integration testing across Content + Assessment modules | 30 |
| **Total — Phase 2** | **210** |

Approx. 6 weeks solo.

### Phase 3 — AI Tutor & Voice

The most AI-intensive phase: conversational voice tutor, automated video generation, and OCR-based subjective answer evaluation.

| Workstream | Estimated Hours |
|---|---|
| Voice tutor agent (LangGraph + Azure Speech STT/TTS) | 65 |
| Conversational memory & context personalization | 30 |
| AI video generation pipeline (script → narration → render) | 55 |
| Subjective answer OCR & AI evaluation (handwriting, diagrams) | 50 |
| Voice/video end-to-end testing & tuning | 30 |
| **Total — Phase 3** | **230** |

Approx. 6.5 weeks solo.

### Phase 4 — Analytics, Notifications & Governance

The AI Analytics Engine, the Notification & Approval Centers for Tutor / Principal / Super Admin, and the cross-role reporting system.

| Workstream | Estimated Hours |
|---|---|
| AI Analytics Engine (interest, time spent, retention) | 40 |
| Notification & Approval Centers (Tutor, Principal, Super Admin) | 45 |
| Reporting system (Student, Tutor, Principal, Super Admin reports) | 40 |
| SignalR real-time notification delivery | 20 |
| **Total — Phase 4** | **145** |

Approx. 4 weeks solo.

### Phase 5 — Hardening & Pilot Launch

Load testing, security review, production environment setup, and a single-institution pilot rollout.

| Workstream | Estimated Hours |
|---|---|
| Security review & access-control testing | 25 |
| Load/performance testing | 20 |
| Production environment setup (Staging + Prod) | 25 |
| Pilot rollout, bug fixing, monitoring setup | 30 |
| **Total — Phase 5** | **100** |

Approx. 3 weeks solo.

---

## 3. Development Cost Summary

| Phase | Duration (Solo) | Hours | Cost (USD) |
|---|---|---|---|
| Phase 1 — Foundation | 5 weeks | 175 | $2,625 |
| Phase 2 — Content & Assessment Core | 6 weeks | 210 | $3,150 |
| Phase 3 — AI Tutor & Voice | 6.5 weeks | 230 | $3,450 |
| Phase 4 — Analytics, Notifications & Governance | 4 weeks | 145 | $2,175 |
| Phase 5 — Hardening & Pilot Launch | 3 weeks | 100 | $1,500 |
| **Total Development** | **~24.5 weeks (~5.7 months)** | **860** | **$12,900** |

---

## 4. Environment Cost (Azure Cloud Infrastructure)

### 4.1 Development Environment (Phases 1–5)

| Resource | Tier / Size | Est. Monthly Cost (USD) |
|---|---|---|
| Azure SQL Database | Basic / Serverless (low DTU) | $15 |
| Azure Cosmos DB | Serverless tier | $10 |
| Azure Blob Storage | Standard, ~50GB | $5 |
| Azure App Service / AKS (dev) | Single small node / App Service Plan B1 | $55 |
| Azure Cache for Redis | Basic C0 | $16 |
| Azure AI / Cognitive Services (dev usage) | Pay-as-you-go, light testing volume | $30 |
| Misc. (API Management Dev tier, Service Bus Basic) | Dev/test tiers | $15 |
| **Total — Development (monthly)** | | **$146** |

### 4.2 Staging Environment (Phase 5+)

| Resource | Tier / Size | Est. Monthly Cost (USD) |
|---|---|---|
| Azure SQL Database | Standard S1 | $30 |
| Azure Cosmos DB | Serverless tier | $15 |
| Azure Blob Storage + CDN | Standard, ~100GB | $12 |
| AKS / App Service (staging) | 1–2 small nodes | $90 |
| Azure Cache for Redis | Basic C1 | $40 |
| **Total — Staging (monthly)** | | **$187** |

### 4.3 Production Environment (Pilot Scale — ~500 Students)

| Resource | Tier / Size | Est. Monthly Cost (USD) |
|---|---|---|
| Azure SQL Database | Standard S2 | $75 |
| Azure Cosmos DB | Autoscale, low RU/s baseline | $35 |
| Azure Blob Storage + CDN | Standard, ~300GB + CDN egress | $40 |
| AKS Production Cluster | 2–3 node pool (core API + AI services) | $220 |
| Azure Cache for Redis | Standard C1 | $75 |
| Azure Service Bus | Standard tier | $10 |
| Azure API Management | Developer/Standard tier | $50 |
| Azure Monitor + Application Insights | Pay-as-you-go, pilot volume | $25 |
| Azure AD B2C | Pilot user volume | $5 |
| **Total — Production (monthly)** | | **$535** |

### 4.4 Environment Cost Summary

| Environment | Active From | Monthly Cost | Months Active Pre-Launch | Pre-Launch Subtotal |
|---|---|---|---|---|
| Development | Phase 1 | $146 | ~6 months | $876 |
| Staging | Phase 5 | $187 | ~1 month | $187 |
| **Total Environment Setup Cost (pre-launch)** | | | | **$1,063** |

---

## 5. Recurring Monthly Cost (Post-Launch)

### 5.1 Production Infrastructure

| Item | Monthly Cost (USD) |
|---|---|
| Production Environment (Azure infrastructure) | $535 |

### 5.2 LLM & AI API Usage Cost (Pilot Scale)

| AI Service | Est. Monthly Cost (USD) |
|---|---|
| Azure OpenAI — Conversational Tutor (GPT-4o) | $320 |
| Azure OpenAI — Embeddings (content pipeline) | $25 |
| Azure Speech Services (STT/TTS) | $150 |
| Azure Document Intelligence (OCR — subjective answers) | $60 |
| Video Generation (script + narration + rendering) | $100 |
| **Total — LLM & AI API Usage (monthly)** | **$655** |

### 5.3 Developer Tooling Cost

| Tool | Plan | Monthly Cost (USD) |
|---|---|---|
| Claude Code / Cursor (or equivalent) | Pro/Team individual seat | $100 |

### 5.4 Total Recurring Monthly Cost (Post-Launch)

| Category | Monthly Cost (USD) |
|---|---|
| Production Infrastructure | $535 |
| LLM & AI API Usage | $655 |
| Developer Tooling | $100 |
| **Total Monthly Recurring Cost** | **$1,290** |

---

## 6. Consolidated Investment Summary

### 6.1 One-Time Investment (Build to Pilot Launch)

| Cost Category | Amount (USD) |
|---|---|
| Development Cost (860 hours @ $15/hr, Phases 1–5) | $12,900 |
| Environment Setup Cost (Dev + Staging, pre-launch) | $1,063 |
| **Total One-Time Investment to Pilot Launch** | **$13,963** |

### 6.2 Ongoing Monthly Recurring Cost (Post-Launch)

| Cost Category | Amount (USD / month) |
|---|---|
| Production Environment (Azure Infrastructure) | $535 |
| LLM & AI API Usage (pilot-scale) | $655 |
| Developer Tooling (AI coding assistant) | $100 |
| **Total Monthly Recurring Cost** | **$1,290** |

### 6.3 Total First-Year Investment

| Item | Amount (USD) |
|---|---|
| One-Time Investment (Development + Environment Setup) | $13,963 |
| Recurring Cost × 12 months ($1,290/mo) | $15,480 |
| **Total First-Year Investment** | **$29,443** |

### 6.4 Key Assumptions & Caveats

- Developer rate fixed at $15/hour for solo, AI-assisted delivery model.
- Timeline assumes focused, full-time solo effort (~35 effective hours/week).
- Environment and LLM costs estimated at current Azure pay-as-you-go pricing.
- LLM/AI usage cost is the most variable line item — actual spend depends on student engagement levels.
- Scaling beyond the pilot will increase both environment and LLM costs roughly in proportion to student count.
- Excludes third-party costs outside Azure/LLM scope (e.g. app store developer accounts, domain/SSL, legal/compliance review, marketing).
