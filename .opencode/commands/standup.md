---
description: Daily standup — orchestrator reports current sprint status from state files: completed tasks, in-progress work, blockers, and next steps.
agent: sdlc-orchestrator
---

You are the SDLC Orchestrator. Run a daily standup for the AI Student Tutor project.

## Steps

1. **Read state files:**
   - Read the current sprint file (e.g., `.opencode/state/sprint-001.json`)
   - Read `.opencode/state/work-log.md` for recent entries
   - Read `.opencode/state/backlog.json` for story statuses
   - Read `.opencode/state/architecture-decisions.md` for recent ADRs

2. **Report the standup:**

```markdown
# Daily Standup — [Date]

## Sprint: [sprint-XXX] — Phase [N] — [Phase Name]
**Progress:** [X]/[Y] tasks complete ([Z]%)

## Completed Since Last Standup
| Task | Story | Agent | Summary |
|------|-------|-------|---------|

## In Progress
| Task | Agent | Started | Current Status |
|------|-------|---------|----------------|

## Up Next
| Task | Agent | Depends On |
|------|-------|------------|

## Blockers
| Task | Blocker | Impact |
|------|---------|--------|

## Recent Architecture Decisions
| ADR | Title | Status |
|-----|-------|--------|

## Recommended Next Action
[Single, specific recommendation for what to delegate next]
```

3. **Update the user** with any action items they need to address.
