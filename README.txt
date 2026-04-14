CLAUDE CODE PLAYGROUND
=======================

This project is your sandbox for learning Claude Code features.
Open this folder in VS Code and start a Claude Code session.

WHAT'S INSIDE
--------------

  CLAUDE.md                          — Project instructions Claude reads every session
  .claude/agents/my-reviewer/        — Custom code review agent
  .claude/skills/greet/              — Custom skill example
  .claude/commands/hello.md          — Custom slash command (/hello)
  .claude/settings.json              — Permissions and project settings
  src/example.ts                     — Sample code to experiment with

THINGS TO TRY
--------------

  1. CLAUDE.md
     - Edit CLAUDE.md and add a new rule like "always use arrow functions"
     - Start a new session and see if Claude follows your rule

  2. Custom command
     - Type /hello in Claude Code to run your custom command
     - Edit .claude/commands/hello.md to change what it does
     - Create a new command: .claude/commands/yourcommand.md

  3. Custom agent
     - Ask Claude to "review src/example.ts" — it may delegate to my-reviewer
     - Edit .claude/agents/my-reviewer/AGENTS.md to change review criteria
     - Create a new agent folder with its own AGENTS.md

  4. Custom skill
     - Invoke /greet to see the skill in action
     - Edit .claude/skills/greet/SKILL.md to change the workflow
     - Create a new skill folder with its own SKILL.md

  5. Settings and permissions
     - Look at .claude/settings.json to see auto-approved tools
     - Try adding hooks (see claude-code-features.txt on your desktop)

  6. Code editing
     - Ask Claude to "add a multiply function to example.ts"
     - Ask Claude to "write tests for example.ts"
     - Ask Claude to "refactor example.ts to use arrow functions"

  7. Git workflow
     - Make changes, then ask Claude to commit them
     - Ask Claude to create a branch and PR

NEXT STEPS
-----------
  - Try adding a hook in settings.json
  - Connect an MCP server (GitHub, Slack, etc.)
  - Try agent teams for multi-agent coordination
  - Explore scheduled tasks / triggers
