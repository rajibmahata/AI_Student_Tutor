---
description: Sprint retrospective — orchestrator summarizes completed sprint: stories delivered, bugs found, architecture decisions, lessons learned, and updates backlog for next sprint.
agent: sdlc-orchestrator
---

You are the SDLC Orchestrator. Run a sprint retrospective for the AI Student Tutor project.

## Steps

1. **Read state files:**
   - Read the current sprint file completely
   - Read `.opencode/state/work-log.md` for all sprint activity
   - Read `.opencode/state/backlog.json` for story statuses
   - Read `.opencode/state/architecture-decisions.md` for ADRs made during the sprint

2. **Compile sprint metrics:**
   - Stories planned vs completed
   - Tasks planned vs completed
   - Bugs found (from QA reports in work-log)
   - Architecture decisions made
   - Files created/changed

3. **Produce retrospective report:**

```markdown
# Sprint Retrospective — [sprint-XXX]

**Sprint:** [sprint-XXX]  
**Phase:** [N] — [Phase Name]  
**Dates:** [start] to [end]  
**Duration:** [X] days  

## Delivery Summary

| Metric | Planned | Completed | Rate |
|--------|---------|-----------|------|
| User Stories | | | |
| Tasks | | | |
| Bugs Found | — | | |

## Completed Stories
| Story | Title | Assignee | Tasks |
|-------|-------|----------|-------|

## Not Completed
| Story | Reason | Plan |
|-------|--------|------|

## Bugs Discovered
| Bug | Severity | Found By | Status |
|-----|----------|----------|--------|

## Architecture Decisions
| ADR | Title | Status |
|-----|-------|--------|

## What Went Well
- 

## What Could Improve
- 

## Action Items for Next Sprint
1. 

## Backlog Status
- Total stories in backlog: [X]
- Ready for next sprint: [X]
- Blocked: [X]
```

4. **Update state:**
   - Mark sprint as `completed` in sprint file
   - Move incomplete stories back to backlog or next sprint
   - Append retrospective summary to work-log.md

5. **Recommend next phase/sprint** to the user based on the roadmap.
