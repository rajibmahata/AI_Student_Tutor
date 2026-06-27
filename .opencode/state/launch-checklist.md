# AI Student Tutor — Production Launch Checklist

## Pre-Launch Verification

### Security
- [ ] Azure AD B2C tenant configured with production user flows
- [ ] JWT issuer validation enforced in production config
- [ ] CORS restricted to production origins only
- [ ] HTTPS enforced (redirect HTTP → HTTPS, HSTS header)
- [ ] All secrets in Azure Key Vault (no hardcoded keys/connection strings)
- [ ] Security headers verified: CSP, X-Frame-Options, X-Content-Type-Options
- [ ] Rate limiting active on all public endpoints
- [ ] Dependency audit complete (npm audit, dotnet list package --vulnerable)
- [ ] Penetration test: SQL injection, XSS, CSRF, auth bypass attempted — all blocked

### Performance
- [ ] k6 load test passed: 500 concurrent users, P95 < 500ms
- [ ] Response compression (Brotli/Gzip) enabled and verified
- [ ] Redis caching active for dashboard and content queries
- [ ] Azure CDN configured for static assets and videos
- [ ] EF Core query plans reviewed — no N+1 queries, proper indexes
- [ ] AI service latency: P95 < 5s for lesson generation, < 2s for voice tutor

### Infrastructure
- [ ] Staging environment deployed and verified
- [ ] Production AKS cluster provisioned (3 nodes, auto-scaling)
- [ ] Azure SQL geo-replication configured
- [ ] Cosmos DB multi-region enabled
- [ ] Blob Storage soft delete enabled (30-day retention)
- [ ] Key Vault access policies correct per environment
- [ ] Application Insights configured with sampling and alert rules

### Monitoring & Alerting
- [ ] Grafana dashboards deployed: API latency, error rates, AI service health
- [ ] Alert rules active: error rate > 1%, AI latency > 5s, DB CPU > 80%
- [ ] Uptime monitoring configured (Azure Application Insights availability tests)
- [ ] Log aggregation: all services → Application Insights with correlation IDs
- [ ] Cost alert: Azure spending threshold at 120% of estimated monthly

### Data
- [ ] Database migrations applied successfully to staging and production
- [ ] Seed data verified: subjects, sample chapters, sample questions
- [ ] Backup verified: point-in-time restore tested
- [ ] GDPR/compliance: student PII minimized in logs, right-to-delete flow tested

### Deployment
- [ ] CI/CD pipeline tested: PR → build → test → deploy staging → deploy prod
- [ ] Rollback procedure documented and tested
- [ ] Blue-green or canary deployment strategy configured
- [ ] Database migration rollback tested
- [ ] Health check endpoints verified (/health, /health/ready, /health/live)

### Pilot Onboarding
- [ ] Pilot institution configured in system (school name, grades, subjects)
- [ ] 5 sample tutors registered and verified
- [ ] 100 sample students registered with learning profiles
- [ ] Sample content uploaded: 10 PDFs across Math/Science/English
- [ ] AI pipeline verified: PDF → lesson generation → tutor review → published
- [ ] Voice tutor tested on iOS and Android
- [ ] Assessment flow tested end-to-end
- [ ] Notification delivery verified (SignalR push)

### Post-Launch Monitoring (Day 1-7)
- [ ] Monitor: API error rate, response times, active users
- [ ] Monitor: AI service usage and costs (OpenAI, Speech, Document Intelligence)
- [ ] Monitor: student engagement metrics vs. baseline
- [ ] Bug tracking: P0/P1 bugs triaged within 24 hours
- [ ] Daily standup with pilot institution contact for feedback

---

## Rollback Procedure

1. Identify issue via Grafana alert or user report
2. Confirm issue is deployment-related (check deployment history in GitHub Actions)
3. Run rollback: `kubectl rollout undo deployment/api -n prod`
4. Verify health: check /health endpoint, run smoke tests
5. If database migration is the cause: restore from point-in-time backup
6. Notify pilot institution of rollback and ETA for fix
7. Root cause analysis within 24 hours
8. Fix → test → deploy → verify

## Emergency Contacts

| Role | Name | Contact |
|------|------|---------|
| Platform Lead | — | — |
| DevOps On-Call | — | — |
| Pilot Institution Admin | — | — |
| Azure Support | — | https://portal.azure.com/#support |
