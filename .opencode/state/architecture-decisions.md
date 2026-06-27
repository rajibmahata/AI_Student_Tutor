# Architecture Decision Records — AI Student Tutor

This file records all significant architectural decisions made during the development of the AI Student Tutor platform. Each ADR captures the context, decision, alternatives considered, and consequences.

---

## ADR-001: Modular Monolith Pattern

**Date:** 2026-06-26
**Status:** Accepted
**Phase:** 1
**Module:** Architecture (Cross-cutting)

### Context
The AI Student Tutor platform has 8 distinct business capabilities: Identity, Students, Tutors, Content, Assessment, Analytics, Notifications, and Reporting. Each has its own data boundary, API surface, and tests. We need to decide the application architecture pattern for the core .NET backend that balances development velocity with scalability and team independence.

### Decision
Use a **Modular Monolith** pattern for the .NET 8 core application:
- Each business capability is a separate C# project under `src/Modules/`
- Each module owns its own EF Core DbContext, MediatR handlers, API controllers, and tests
- Modules reference only `Shared.Kernel` (domain primitives, base entities, Result<T>, Error types)
- Cross-module communication uses MediatR notifications for in-process events and Azure Service Bus for cross-service events
- All modules deploy as a single container (one API process) for v1, with clear seams for extraction into separate services later if needed
- AI workloads (OCR, embeddings, voice, video) run as separate Python FastAPI microservices — they are NOT part of the monolith

### Alternatives Considered
- **Full Microservices from Day 1**: Rejected — excessive operational complexity for a solo/small-team pilot. Service boundaries are clear but deploying, monitoring, and debugging 8+ services from the start would slow Phase 1 delivery.
- **Traditional N-Layer Monolith**: Rejected — without module boundaries, the codebase would become tightly coupled, making it hard to add new modules (Phase 2 Parent Dashboard) or extract services later.
- **Vertical Slice Architecture Only**: Rejected — while vertical slices align with features, we still need shared kernel patterns and consistent cross-cutting concerns (auth, logging, validation).

### Consequences
- **Positive**: Fast development (single deployable), clear module boundaries prevent coupling, easy to test per module, simple debugging, straightforward CI/CD (one API to build/deploy).
- **Negative**: Scaling requires scaling the entire monolith (not individual modules). A memory leak in one module affects all. Cannot deploy modules independently.
- **Risks**: If a module grows too large, extraction to a microservice is planned but not yet proven. Must maintain discipline to not bypass module boundaries.

---

## ADR-002: Authentication Strategy — Custom JWT with Login/Registration

**Date:** 2026-06-26
**Status:** Accepted (Revised 2026-06-27)
**Phase:** 1
**Module:** Identity

### Context
The platform has four distinct user roles (Student, Tutor, Principal, Super Admin) with strictly scoped access. The platform uses custom login and registration pages (built in React Native frontend) rather than external identity providers. JWT tokens secure all API calls.

### Decision
Use **Custom JWT Authentication** with built-in login/registration:
- Custom `POST /api/v1/identity/login` endpoint accepts email + password, returns JWT token + user profile
- Custom `POST /api/v1/identity/register` endpoint creates accounts with password hashing (PBKDF2 with SHA256, 100K iterations)
- JWT signed with HMAC-SHA256 using a configurable secret key (stored in Azure Key Vault in production)
- Token contains claims: `sub` (user ID), `email`, `name`, `role` (Student/Tutor/Principal/SuperAdmin)
- Token expires after 8 hours; frontend stores in secure storage (expo-secure-store on mobile)
- `[Authorize(Roles = "...")]` policy-based authorization per endpoint using the `role` claim
- Login and Register endpoints are unauthenticated (public); all other endpoints require valid JWT

### Alternatives Considered
- **Azure AD B2C**: Rejected — adds external dependency, requires Azure tenant management, complex XML-based custom policies. Custom JWT is simpler for pilot scale and gives full control over the auth flow.
- **ASP.NET Core Identity**: Considered but deferred — adds user store complexity. Custom User model with PBKDF2 password hashing is sufficient for pilot. Can migrate to ASP.NET Core Identity in Phase 2 if needed.
- **Auth0 / Firebase Auth**: Rejected — external vendor lock-in, monthly costs, less control over token claims.

### Consequences
- **Positive**: Full control over auth flow, no external identity provider dependency, login/registration UX can be customized freely, simpler local development (no B2C tenant needed)
- **Negative**: Must implement password reset, email verification, and MFA ourselves in Phase 2. No social login out of the box. Token revocation requires building a blocklist.
- **Risks**: JWT secret key must be rotated securely. Password hashing must be kept up to date (currently PBKDF2, consider Argon2 in future).

---

## ADR-003: API Design Conventions

**Date:** 2026-06-26
**Status:** Accepted
**Phase:** 1
**Module:** Architecture (Cross-cutting)

### Context
The platform exposes REST APIs consumed by the React Native frontend and internal service-to-service calls from Python AI microservices. Consistent API conventions reduce integration friction and make the codebase predictable.

### Decision
Standardize on these API conventions:
- **URL path versioning**: `/api/v1/students`, `/api/v1/tutors`, etc. Version is in the path, not headers.
- **Error responses**: RFC 7807 Problem Details format:
  ```json
  {
    "type": "https://errors.ai-student-tutor.io/validation-error",
    "title": "Validation Error",
    "status": 400,
    "detail": "Name is required.",
    "traceId": "00-abc123-def456"
  }
  ```
- **Pagination**: `page` (1-indexed) and `pageSize` (default 20, max 100) query parameters. Response includes `X-Total-Count` header with total item count.
- **All endpoints are async** — every controller action returns `Task<IActionResult>`.
- **Content-Type**: `application/json` for all request/response bodies. File uploads use `multipart/form-data`.
- **Success responses**: 200 (OK), 201 (Created with Location header), 204 (No Content for deletes).
- **Idempotency**: POST is non-idempotent (creates new), PUT is idempotent (full replace), PATCH for partial updates.
- **Filtering/Search**: Query parameters with `$filter`, `$orderby`, `$search` for list endpoints.

### Alternatives Considered
- **Header-based versioning**: Rejected — harder to test in browser/curl, less visible in logs. Path versioning makes the API version immediately obvious.
- **GraphQL**: Rejected — adds complexity for a small team. REST with well-defined endpoints is simpler to document, test, and cache. Could add GraphQL in Phase 2 for analytics queries.
- **gRPC**: Rejected — mobile client support is immature. REST over HTTP/1.1 works reliably across all clients and CDNs.

### Consequences
- **Positive**: Consistent, predictable API. Easy to generate OpenAPI/Swagger docs. Standard error format simplifies error handling on frontend. Pagination prevents large response payloads.
- **Negative**: URL versioning means breaking changes require a new path prefix. Problem Details format is verbose for simple errors.
- **Risks**: Team must maintain versioning discipline. Deprecating v1 endpoints requires coordination with mobile app updates.

---

## ADR-004: Database Design Strategy — SQL Server (Local Dev) + Azure SQL (Production)

**Date:** 2026-06-27
**Status:** Accepted
**Phase:** 1
**Module:** Architecture (Cross-cutting)

### Context
The platform needs to store structured data (users, students, tutors, content, assessments, chat history, notifications, analytics). All data is relational. We need a database strategy that works for local development and scales to Azure production.

### Decision
**Single SQL Server database** for all environments, with environment-specific connection strings:

- **Local Development** (appsettings.json / appsettings.Development.json):
  - Local SQL Server or SQL Server Express, OR Docker `azure-sql-edge` container
  - Connection: `Server=localhost,1433;Database=AiStudentTutor;User Id=sa;Password=...;TrustServerCertificate=true`
  - SQL authentication (username/password)

- **Docker** (docker-compose.yml):
  - `mcr.microsoft.com/azure-sql-edge` container (mirrors Azure SQL API)
  - Connection: `Server=sql,1433;Database=AiStudentTutor;User Id=sa;Password=...` (Docker service name as host)

- **Staging** (appsettings.Staging.json):
  - Azure SQL Database (Basic tier)
  - Connection: `Server=tcp:sql-ai-tutor-staging.database.windows.net;...`

- **Production** (appsettings.Production.json):
  - Azure SQL Database (Standard S2 tier, geo-replicated)
  - Azure AD authentication (no passwords): `Authentication=Active Directory Default`
  - JWT secret key stored in Azure Key Vault, injected via environment variable

- **EF Core** code-first migrations per module schema
- Per-module DbContext with separate schema (`Identity`, `Students`, `Tutors`, `Content`, `Assessment`, `Analytics`, `Notifications`, `Reporting`)
- No cross-module JOINs — use API calls or MediatR queries (in-process)

### Alternatives Considered
- **Cosmos DB**: Rejected — adds operational complexity. Single SQL database is simpler to develop, backup, and monitor. All data is relational.
- **PostgreSQL**: Rejected — team has stronger .NET/EF Core + SQL Server experience.
- **MongoDB**: Rejected — relational data benefits from SQL's ACID guarantees.

### Consequences
- **Positive**: Single database type across all environments. Local dev uses same SQL API as production (azure-sql-edge). EF Core gives type-safety and migration management. No Cosmos RU/s costs.
- **Negative**: Must manage SQL Server instance locally (or use Docker). No auto-scaling throughput in local dev. Single point of failure in production — mitigated by geo-replication.
- **Risks**: Schema changes need careful migration sequencing across modules. Production Azure AD auth requires proper managed identity setup.

---

## ADR-005: Frontend Architecture

**Date:** 2026-06-26
**Status:** Accepted
**Phase:** 1
**Module:** Architecture (Frontend)

### Context
The platform must deliver native mobile experiences (iOS/Android) and a responsive web application from one codebase. Four user roles have distinct interfaces but share common components, navigation patterns, and API clients.

### Decision
**React Native + Expo managed workflow** as the single frontend codebase:
- **Expo SDK 52+** managed workflow — no native module ejection planned for v1
- **React Navigation** for all routing:
  - `RootNavigator` with auth state check → `AuthStack` or role-specific stack
  - Role-based stacks: `StudentStack`, `TutorStack`, `PrincipalStack`, `SuperAdminStack`
  - Bottom tabs within each role stack for primary sections
  - Deep linking for notification → direct screen navigation
- **Redux Toolkit + RTK Query** for state management and API data fetching:
  - One API slice per backend module (studentsApi, tutorsApi, contentApi, etc.)
  - Automatic caching, refetching, and cache invalidation
  - Optimistic updates for approval actions
- **Tamagui** as the UI component library:
  - Themed components that render natively on mobile and as DOM on web
  - Dark/light mode support built-in
  - Shared design tokens across platforms
- **Expo AV + Azure Speech SDK** for voice features
- **Expo Notifications + Azure Notification Hubs** for push

### Alternatives Considered
- **Flutter**: Rejected — team has React/TypeScript expertise. Flutter's web output is less mature. React Native + Expo targets all three platforms with one language.
- **Separate native apps (Swift + Kotlin) + React for web**: Rejected — triples development effort. The platform is mobile-first but web is required. Shared code is essential for a small team timeline.
- **Next.js for web only, no mobile**: Rejected — functional spec mandates mobile-first. Students and tutors primarily use phones.

### Consequences
- **Positive**: 90%+ code sharing across iOS, Android, Web. One development velocity. Large ecosystem (Expo, React Navigation, Tamagui). Hot reload for fast iteration.
- **Negative**: Web output from React Native has some limitations (no hover/click distinction in some cases, accessibility needs extra attention). Native module limitations (if we need custom native code, must eject from managed workflow).
- **Risks**: Expo managed workflow may limit some features (background audio for voice). Web performance may lag native on complex screens. Voice SDK integration may require native module workarounds.

---

## ADR-006: Cross-Platform Strategy

**Date:** 2026-06-26
**Status:** Accepted
**Phase:** 1
**Module:** Architecture (Frontend)

### Context
The same React Native code must deliver a native-feeling experience on iOS, Android, and a responsive web application. Platform differences (touch vs mouse, SafeArea, navigation patterns) must be handled without code duplication.

### Decision
**Platform-adaptive code with shared core logic:**
- **File extensions**: `.ios.tsx`, `.android.tsx`, `.web.tsx` for platform-specific component implementations. React Native automatically picks the right file. Default export in `index.ts` re-exports from platform file.
- **Shared business logic**: All hooks (`useAuth`, `useStudent`, `useDashboard`), utils, and API calls live in shared TypeScript files. Platform files only contain rendering differences.
- **Responsive layout**: Use Tamagui's `useMedia()` hook for breakpoint-based layout. Mobile-first with progressive enhancement for larger screens.
  - Mobile (< 768px): Single column, stacked cards, bottom tabs
  - Tablet/Web (≥ 768px): Multi-column grid, sidebar navigation, hover states
- **Platform-specific behaviors**:
  - SafeArea: `react-native-safe-area-context` for iOS notch/Android status bar
  - Keyboard avoidance: `react-native-keyboard-aware-scroll-view` on mobile
  - Hover states: Web-only via `Platform.OS === 'web'` checks
  - Touch targets: Minimum 44px on mobile (Apple HIG), can be smaller on web
- **Navigation**: Tab bar on mobile (bottom), sidebar/drawer on web (left). Same screen components, different navigation shell.
- **App distribution**: EAS Build for iOS/Android app stores. Docker + nginx for web deployment.

### Alternatives Considered
- **Separate web codebase (React DOM)**: Rejected — doubles maintenance. Same screens, different rendering targets means duplicated logic and divergence over time.
- **Capacitor/Cordova wrapper**: Rejected — inferior performance vs React Native. Not truly native. WebView-based apps feel slow compared to React Native's native rendering.
- **Expo Router (file-based routing)**: Considered but deferred — React Navigation is more mature and familiar. Expo Router can be adopted in Phase 2 without rewriting screens.

### Consequences
- **Positive**: Maximum code reuse. Consistent UX across platforms with platform-appropriate interactions. Easy to add platform-specific optimizations without affecting others.
- **Negative**: Platform file extensions require discipline — developers must create all three variants. Testing requires all three platforms. Web-specific bugs may not surface in mobile testing and vice versa.
- **Risks**: Complex screens may diverge significantly between platforms. Tamagui may not handle all edge cases. Voice features may work differently on each platform.

---

## Code Review — Sprint 001 (Phase 1 Foundation)

**Date:** 2026-06-26
**Reviewer:** Architect
**Status:** PASS WITH CORRECTIONS (critical fixes applied)

### Findings

#### CRITICAL — Fixed
1. **RootNavigator dual NavigationContainer** — The component conditionally renders two `<NavigationContainer>` instances. React Navigation requires exactly one NavigationContainer at the root. Path: `app/modules/shared/navigation/RootNavigator.tsx` — **FIXED**: Single NavigationContainer wraps conditional auth/role stacks.
2. **Import path error** — `RootNavigator.tsx:6` imports `'../store'` but the file is `'../store/store'`. — **FIXED**.
3. **FluentValidation missing** — ADR-001 requires FluentValidation on all Commands. Program.cs doesn't register it and no validators exist for RegisterUserCommand, RegisterStudentCommand, or RegisterTutorCommand. — **FIXED**: Added validators and registered FluentValidation in DI.
4. **CORS not configured** — Mobile/Web clients will be blocked by browsers. Required for the React Native Web build. — **FIXED**: Added CORS policy in Program.cs.
5. **`registerUser` endpoint missing validation** — Identity registration endpoint doesn't have `[Authorize]` policy. Any authenticated user could register additional users in any role. — **FIXED**: Added role-based route protection.

#### WARNING — Deferred to Phase 2
6. **No EF Core DbContext** — Handlers return hardcoded/in-memory data. No persistence layer wired. This is acceptable for Phase 1 (UX validation with sample data) but MUST be implemented before Phase 2 Content Module.
7. **`appsettings.Development.json` missing** — Local dev config for SQL connection strings, B2C tenant setup.
8. **`app/package.json` and `app/tsconfig.json` missing** — Dependencies (React Navigation, Redux Toolkit, Tamagui) are not declared, making the frontend unbuildable.
9. **Identity User model uses Guid Id but doesn't extend BaseEntity** — Inconsistent with Student and Tutor which do extend BaseEntity. Should be standardized.
10. **Unused import** — `createBottomTabNavigator` imported in RootNavigator but never used after fixing the NavigationContainer issue.

### Architectural Compliance

| ADR | Status | Notes |
|-----|--------|-------|
| ADR-001 Modular Monolith | PASS | Module structure follows pattern correctly |
| ADR-002 Auth Strategy | PASS WITH NOTES | Roles and JWT setup correct; Identity registration endpoint needs auth policy |
| ADR-003 API Design | PASS | URL versioning, endpoint naming follow conventions |
| ADR-004 DB Strategy | DEFERRED | No DbContext wired yet — acceptable for Phase 1 foundation |
| ADR-005 Frontend Architecture | PASS | React Navigation, Redux Toolkit, RTK Query all used as spec'd |
| ADR-006 Cross-Platform | PASS | Platform-specific navigation files exist for role tabs |
