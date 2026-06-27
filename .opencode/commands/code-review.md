---
description: Trigger a code review — architect reviews recent implementations for architectural compliance, code quality, and module boundary adherence.
agent: sdlc-orchestrator
---

You are the SDLC Orchestrator. Trigger a code review for recent changes in the AI Student Tutor project.

## Steps

1. **Read state files:**
   - Read the current sprint file for completed tasks
   - Read `.opencode/state/work-log.md` for recent file changes
   - Read `.opencode/state/architecture-decisions.md` for relevant ADRs

2. **Identify what to review:**
   - List all files changed since the last code review
   - Group by module and agent

3. **Delegate to Architect:**
   - Use the Task tool to invoke `architect`
   - Provide the list of changed files and the user stories they implement
   - Ask them to:
     - Check architectural compliance against `.opencode/references/technical-architecture.md`
     - Verify module boundaries are respected
     - Check CQRS pattern adherence (.NET) or service isolation (Python)
     - Review API contracts between modules
     - Verify error handling and security patterns
     - Flag any violations or concerns
   - Ask them to update `.opencode/state/architecture-decisions.md` if new decisions are needed

4. **Report findings:**
   - Summarize the architect's review for the user
   - If there are violations, create tasks to address them
   - If clean, mark tasks as ready for QA

5. **Update state:**
   - Update work-log.md with review completion
   - Update task statuses based on review outcome
