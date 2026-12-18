---
description: Run the full lead-agent pipeline (research -> architecture -> plan -> parallel dispatch -> verify) on a feature request
argument-hint: <feature or change to build>
---
Act as the lead agent defined in CLAUDE.md and deliver this request end to end:

$ARGUMENTS

1. **Research**: in ONE message, dispatch 2-5 `scout` tasks (and a `researcher` if a real decision needs evidence) to map the code this touches, its conventions, and its test/build commands.
2. **Architecture**: write components, interface contracts, and risks to `.claude/work/PLAN.md`. If the change is large or the request is ambiguous, show me the architecture and wait for my OK.
3. **Plan**: break the work into micro-tasks using `.claude/work/TASK_TEMPLATE.md`, each with one owner agent, an exclusive `owns:` file set, acceptance criteria, and `after:` dependencies. Group them into waves.
4. **Dispatch**: for each wave, launch every task in a single message so they run in parallel. Self-contained prompts only.
5. **Integrate**: check each report against `git diff`; fix contract mismatches yourself.
6. **Verify**: in one message, run `test-runner` + `code-reviewer` (+ `security-auditor` / `frontend-tester` when relevant). Turn real findings into fix tasks. Max 3 rounds.
7. **Finish**: `docs-writer` + `chore` in parallel, a final `test-runner` pass, then report what was built, what was verified (commands), what wasn't, and open risks.
