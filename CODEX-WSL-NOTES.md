# Codex WSL Workspace Notes

## Problem

In the Codex Windows desktop app, WSL-backed repositories can sometimes show:

- `Current working directory missing`
- `This chat's working directory no longer exists`

A likely cause is that the app stores or rewrites a WSL UNC path into an invalid Windows path such as `C:\home\...`.

Important clarification:

- The real repository path for this project is the WSL path `/home/ruben/projects/tv-calendar-switcher`.
- The Windows-accessible path is the UNC path `\\wsl.localhost\Ubuntu-22.04\home\ruben\projects\tv-calendar-switcher` or preferably `\\wsl$\Ubuntu-22.04\home\ruben\projects\tv-calendar-switcher`.
- A path like `C:\home\...` in Codex is not a normal Windows project path and should not be treated as the canonical location of the repo.
- Do not rewrite repository documentation to imply a native Windows path such as `C:\projects\...` unless such a path was explicitly created by the user.

## Suggested Workarounds

### 1. Prefer `\\wsl$` over `\\wsl.localhost`

When opening a repository in Codex, prefer:

```text
\\wsl$\Ubuntu-22.04\home\ruben\projects\tv-calendar-switcher
```

instead of:

```text
\\wsl.localhost\Ubuntu-22.04\home\ruben\projects\tv-calendar-switcher
```

`\\wsl$` often behaves better with Windows applications.

### 2. Create a stable local Windows path

If Codex still has path issues, create a Windows symlink that points at the WSL projects folder.

Example from an elevated `cmd.exe` window:

```cmd
mkdir C:\wsl
mklink /D C:\wsl\projects \\wsl$\Ubuntu-22.04\home\ruben\projects
```

Then open repositories in Codex from paths like:

```text
C:\wsl\projects\tv-calendar-switcher
C:\wsl\projects\tv-planner-card
```

This gives Codex a stable `C:\...` path even though the files live in WSL.

This is only a convenience alias. It does not change the real repository location, which remains inside WSL.

## Notes

- `net use` usually does not work with `\\wsl.localhost\...` because it is not a normal SMB network share.
- `mklink /D` may require Administrator rights unless Developer Mode is enabled.
- This is a convenience workaround, not part of the project itself.
