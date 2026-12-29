# PLAN_no-cd-hook — global Claude setup (planned from rs7-shared-native)

## Title
Hook that stops Claude switching projects with cd

Agreed 2026-12-30. Backs up the global CLAUDE.md rule "Never switch projects". The files changed are
all in `~/.claude/shared`, not in this package.

## Plan
- [x] New `~/.claude/shared/hooks/no-project-switch-guard.js`: denies a Bash or PowerShell command that changes folder into another project. A session opened at `C:\claude\rs7` is exempt; going back to the session's own project is always allowed
- [x] Test it with sample commands, both allowed and blocked
- [x] Add it to the shared `settings.json`, validate the JSON, copy it to `~/.claude/settings.json`
- [x] Mention it in the global CLAUDE.md section and the shared README.md

## Changes
### ~/.claude/shared/hooks/no-project-switch-guard.js
- New hook: blocks cd, chdir, pushd, sl, Set-Location and Push-Location into another project. 27
  sample commands tested, allowed and blocked

### ~/.claude/shared/settings.json (and the copy in ~/.claude/settings.json)
- The hook added for Bash and PowerShell

### ~/.claude/shared/CLAUDE.md, ~/.claude/shared/README.md
- The hook named in "Never switch projects" and in the list of hooks

## Testing
- [ ] In a new session in any rs7-* project, ask Claude to run: cd C:/claude/rs7/rs7-does-not-exist. It is blocked by no-project-switch-guard
- [ ] In a session opened at C:\claude\rs7, the same command is not blocked (it just fails: no such folder)
