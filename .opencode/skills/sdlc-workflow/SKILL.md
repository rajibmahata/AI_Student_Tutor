---
name: sdlc-workflow
description: Use ONLY when the orchestrator agent is managing the AI workforce through the Software Development Lifecycle for the AI Student Tutor platform. Defines phase gates, task delegation patterns, state file formats, and sprint ceremonies (planning, standup, review, retro).
---

# SDLC Workflow — AI Student Tutor

This skill defines the complete Software Development Lifecycle for building the **AI Student Tutor** platform using the AI Workforce agent team.

## Agent Team Reference

| Agent | Role | Hidden |
|-------|------|--------|
| `sdlc-orchestrator` | SDLC Manager (primary) | No |
| `product-owner` | Product Owner | Yes |
| `architect` | System Architect | Yes |
| `backend-dev-1` | Backend Dev (.NET) | Yes |
| `backend-dev-2` | Backend Dev (Python AI) | Yes |
| `frontend-dev-1` | Frontend Dev (Student/Tutor) | Yes |
| `frontend-dev-2` | Frontend Dev (Admin/Shared) | Yes |
| `qa-ui` | QA Engineer (UI) | Yes |
| `qa-functional` | QA Engineer (Functional) | Yes |
| `uiux-designer` | UI/UX Designer | Yes |
| `devops` | DevOps Engineer | Yes |

## State Files (`.opencode/state/`)

### backlog.json
```json
[
  {
    "id": "STORY-XXX",
    "title": "string",
    "phase": 1-5,
    "module": "Identity|Students|Tutors|Content|Assessment|Analytics|Notifications|Reporting",
    "description": "As a [role], I want [feature] so that [value]",
    "acceptance_criteria": ["criterion 1", "criterion 2"],
    "priority": "P0|P1|P2",
    "status": "backlog|ready|in_progress|done|blocked",
    "assignee": "agent-name|null",
    "sprint": "sprint-XXX|null"
  }
]
```

### sprint-XXX.json
```json
{
  "sprint": "sprint-001",
  "phase": 1,
  "start_date": "YYYY-MM-DD",
  "end_date": "YYYY-MM-DD",
  "status": "planning|active|completed",
  "stories": ["STORY-001", "STORY-002"],
  "tasks": [
    {
      "id": "TASK-001",
      "story": "STORY-001",
      "description": "Implement Azure AD B2C integration",
      "assignee": "backend-dev-1",
      "status": "todo|in_progress|done|blocked",
      "artifacts": ["src/Modules/Identity/..."],
      "completed_at": "ISO timestamp or null"
    }
  ]
}
```

### architecture-decisions.md
ADR format (see architect agent for template).

### work-log.md
```markdown
| Timestamp | Agent | Action | Summary | Files |
|-----------|-------|--------|---------|-------|
| 2026-06-26 10:00 | sdlc-orchestrator | Sprint Start | Created sprint-001 for Phase 1 | sprint-001.json |
| 2026-06-26 10:05 | product-owner | Write Stories | 8 stories for Phase 1 Foundation | backlog.json |
```

## 5-Phase SDLC

### Phase 1 — Foundation (175 hrs)
1. `product-owner` → Break down Phase 1 into user stories → update backlog.json
2. `architect` → Design Identity Module, navigation, registration flows → update architecture-decisions.md
3. `uiux-designer` → Design auth screens, dashboards, navigation components
4. `backend-dev-1` → Identity Module, Azure AD B2C, registration APIs, dashboard endpoints
5. `frontend-dev-1` + `frontend-dev-2` → Implement registration flows and dashboards (parallel)
6. `architect` → Code review Phase 1
7. `qa-functional` → Test registration, auth, API endpoints
8. `qa-ui` → Test UI across platforms, accessibility
9. `devops` → Set up Dev environment, CI/CD pipeline bootstrap

### Phase 2 — Content & Assessment Core (210 hrs)
1. `product-owner` → Stories for content pipeline, validation, assessments
2. `architect` → Design Content Module, AI pipeline contracts, Assessment engine
3. `uiux-designer` → Content upload UI, tutor review UI, assessment screens
4. `backend-dev-1` → Content Module, Assessment engine, tutor validation workflow
5. `backend-dev-2` → PDF extraction, embeddings, lesson generator
6. `frontend-dev-1` + `frontend-dev-2` → Content and assessment UIs (parallel)
7. `architect` → Code review Phase 2
8. `qa-functional` + `qa-ui` → Test Phase 2 (parallel)

### Phase 3 — AI Tutor & Voice (230 hrs)
(Same pattern — see cost-estimate.md for workstreams)

### Phase 4 — Analytics, Notifications & Governance (145 hrs)
(Same pattern — see cost-estimate.md for workstreams)

### Phase 5 — Hardening & Pilot Launch (100 hrs)
(Same pattern — see cost-estimate.md for workstreams)

## Sprint Ceremonies

### Sprint Planning (trigger: @sprint-planning or /sprint-start)
1. Orchestrator reads backlog.json
2. Product Owner selects stories for sprint
3. Architect validates dependencies
4. Orchestrator creates sprint-XXX.json with tasks
5. Orchestrator announces sprint to user

### Daily Standup (trigger: @standup or /standup)
Orchestrator reports:
- What was completed since last standup
- What's in progress
- Any blockers
- What's next
Based on work-log.md and sprint status.

### Code Review (trigger: @code-review or /code-review)
Orchestrator delegates to architect:
- Review all changed files since last review
- Check architectural compliance
- Flag issues
- Update architecture-decisions.md

### Sprint Retro (trigger: @sprint-retro or /sprint-retro)
Orchestrator summarizes:
- Stories completed vs planned
- Bugs found
- Architecture decisions made
- Lessons learned
- Updates backlog for next sprint

## Parallelism Rules

- `frontend-dev-1` and `frontend-dev-2` can always work in parallel (different modules)
- `backend-dev-1` and `backend-dev-2` can work in parallel when the API contract is defined
- `qa-ui` and `qa-functional` can work in parallel on the same feature
- `uiux-designer` must complete before frontend devs start on a feature
- `architect` must complete module designs before backend devs start
- Code review must happen after development before QA starts
- CI/CD pipeline setup is a prerequisite for all development

## State Persistence Protocol

After every delegation, the orchestrator MUST:
1. Update the task status in sprint-XXX.json
2. Append to work-log.md
3. If a story is completed, update backlog.json status
4. If an architectural decision is made, update architecture-decisions.md

This is non-negotiable. State files are what enable session resumption.
