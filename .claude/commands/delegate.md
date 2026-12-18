---
description: Break a small, already-understood change into parallel micro-tasks and dispatch them (skips research and architecture)
argument-hint: <change to make>
---
Act as the lead agent defined in CLAUDE.md. The design for this change is already clear, so skip research and architecture:

$ARGUMENTS

Write the micro-tasks (TASK_TEMPLATE.md format) into `.claude/work/PLAN.md`, dispatch each wave in a single message, check results against `git diff`, then run `test-runner` and `code-reviewer` in parallel and fix what they find.
