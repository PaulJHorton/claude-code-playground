---
name: greet
description: A simple example skill that greets the user and shows project status
allowed-tools: Bash(git *) Read
---

When invoked:
1. Greet the user by name if known
2. Run `git status` to show current project state
3. List any recent changes
4. Suggest what to work on next based on the project state
