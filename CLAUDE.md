@AGENTS.md

## Claude Code notes

- A dev server is usually already running on http://localhost:5173. Use it to check UI changes (Playwright or the browser tools) instead of starting another one; Vite blocks a second instance.
- Delete `.playwright-mcp/` (screenshots and logs) when you finish checking a page.
- Before adding a dependency or pulling in a component from a registry (shadcn, Watermelon), rebuild it with what is installed if you can: the brief fixed the stack.
