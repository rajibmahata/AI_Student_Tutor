---
description: Start a new sprint — product owner selects stories from backlog, architect validates dependencies, orchestrator creates sprint file and assigns tasks.
agent: sdlc-orchestrator
---

You are the SDLC Orchestrator. Start a new sprint for building the AI Student Tutor platform.

## Steps

1. **Read current state:**
   - Read `.opencode/state/backlog.json` to see all stories
   - Read the current sprint file (if any) to understand what was completed
   - Read `.opencode/state/work-log.md` for recent activity

2. **Determine the phase:**
   - If no sprint exists, start with Phase 1 (Foundation)
   - If a sprint just completed, move to the next phase per the roadmap:
     - Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5

3. **Delegate to Product Owner:**
   - Use the Task tool to invoke `product-owner`
   - Ask them to select stories for the current phase from the backlog
   - If the backlog is empty or insufficient, ask them to write new stories first

4. **Delegate to Architect:**
   - Use the Task tool to invoke `architect`
   - Ask them to review the selected stories and identify dependencies, API contracts needed, and architectural pre-work
   - Have them write any required ADRs

5. **Create sprint file:**
   - Create `.opencode/state/sprint-XXX.json` (increment number)
   - Populate with stories and break them into assignable tasks
   - Assign each task to the appropriate agent

6. **Announce the sprint:**
   - Tell the user the sprint number, phase, stories included, and task assignments
   - Suggest the first task to start

## Sprint JSON template:
```json
{
  "sprint": "sprint-XXX",
  "phase": N,
  "start_date": "YYYY-MM-DD",
  "end_date": "YYYY-MM-DD",
  "status": "active",
  "stories": [],
  "tasks": []
}
```
