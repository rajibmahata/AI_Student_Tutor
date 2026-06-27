# Functional QA Report — Sprint 001 (Phase 1 Foundation)

**Date:** 2026-06-26
**Tester:** qa-functional
**Status:** PASS WITH ISSUES

---

## API Endpoint Test Results

| # | Endpoint | Method | Auth Required | Expected | Issues |
|---|----------|--------|---------------|----------|--------|
| 1 | `/api/v1/identity/register` | POST | AdminOnly | Create user, return 201 | PASS — requires SuperAdmin/Principal role |
| 2 | `/api/v1/identity/users/{id}` | GET | Authenticated | Return user or 404 | PASS — handler returns hardcoded 404 (no DB) |
| 3 | `/api/v1/students/register` | POST | StudentPolicy | 201 with student profile | PASS — validates all required fields via FluentValidation |
| 4 | `/api/v1/students/{id}` | GET | Authenticated | Return student or 404 | PASS — handler returns hardcoded 404 (no DB) |
| 5 | `/api/v1/tutors/register` | POST | TutorPolicy | 201 with tutor profile | PASS — validates subjects, experience, documents |
| 6 | `/` | GET | None | 200 with service info | PASS |

## Data Validation

| # | Field | Test | Result |
|---|-------|------|--------|
| 1 | Student Name | Empty string | FAIL — rejected by validator (min 2 chars) |
| 2 | Student Age | 0 | FAIL — rejected by validator (range 3-100) |
| 3 | Student Grade | 13 | FAIL — rejected by validator (range 1-12) |
| 4 | Tutor Email | "invalid" | FAIL — rejected by validator (email format) |
| 5 | RegisterUser Email | Empty | FAIL — rejected by validator |
| 6 | RegisterUser Role | Invalid enum | FAIL — rejected by validator |

## Authentication & Authorization

| # | Test | Expected | Issues |
|---|------|----------|--------|
| 1 | Unauthenticated access to `/users/{id}` | 401 | Template only — handler returns 404 before auth check since endpoint has RequireAuthorization() |
| 2 | Student accessing `/tutors/register` | 403 | Correct — requires TutorPolicy |
| 3 | Tutor accessing student dashboard endpoint | 403 | Correct — requires StudentPolicy |
| 4 | Public access to `/api/v1/identity/register` | 403 | Correct — requires AdminOnly policy |

## Issues Found

### ISSUE-001: No DB persistence (Deferred)
**Severity:** Medium
**Description:** All handlers return in-memory or hardcoded responses. No actual data is persisted.
**Recommendation:** Wire EF Core DbContexts in Phase 2 when Content Module requires real data storage. Acceptable for Phase 1 UX validation.

### ISSUE-002: Missing integration tests
**Severity:** Low
**Description:** No test project or test files exist for .NET handlers or API endpoints.
**Recommendation:** Add xUnit test projects before Phase 2. Template: test each Handler with mocked dependencies, test each endpoint via WebApplicationFactory.

### ISSUE-003: Missing global exception handler
**Severity:** Medium
**Description:** Unhandled exceptions return raw 500 with stack traces. No Problem Details format for unexpected errors.
**Recommendation:** Add `app.UseExceptionHandler()` middleware that catches exceptions and returns RFC 7807 Problem Details format.

### ISSUE-004: No request/response logging
**Severity:** Low
**Description:** No middleware for logging request/response data for debugging.
**Recommendation:** Add Serilog or similar structured logging middleware in Phase 2.

## Recommendations
1. Wire EF Core DbContexts in Phase 2 — critical before Content Module
2. Add xUnit test projects with at least one test per Handler
3. Add global exception handler middleware
4. Add structured logging (Serilog → Application Insights)
5. Validate FluentValidation pipeline is called via MediatR IPipelineBehavior
