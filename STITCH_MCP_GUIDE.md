# Google Stitch + Claude Code: MCP Integration Guide

This guide documents how to connect Google Stitch (stitch.withgoogle.com) with Claude Code to fetch AI-generated UI designs and translate them into production code for any tech stack.

## Prerequisites

- Node.js installed
- `@_davideast/stitch-mcp` package installed globally:
  ```bash
  npm install -g @_davideast/stitch-mcp
  ```
- A Stitch API key (generated at stitch.withgoogle.com under project settings)

## MCP Server Configuration

Add the Stitch MCP server to your Claude Code settings file (`~/.claude/settings.json`):

```json
{
  "mcpServers": {
    "stitch": {
      "command": "node",
      "args": [
        "<path-to-global-node-modules>/@_davideast/stitch-mcp/bin/stitch-mcp.js",
        "proxy"
      ],
      "env": {
        "STITCH_API_KEY": "<your-stitch-api-key>"
      }
    }
  }
}
```

To find your global `node_modules` path, run:
```bash
npm root -g
```

**Important**: The MCP server must use `proxy` mode (stdio transport). Remote HTTP transport is not supported by Claude Code.

### Known Limitation

As of March 2026, the MCP server connects but **does not register its tools** in the Claude Code tool list. This means you cannot call Stitch tools directly via MCP tool invocations. Use the **CLI workaround** described below instead.

---

## CLI Usage (Recommended)

Since the MCP tools don't register properly, use the `stitch-mcp` CLI directly via Bash. Set the `STITCH_API_KEY` environment variable before each command, or export it for your session:

```bash
export STITCH_API_KEY="<your-key>"
```

### List All Screens in a Project

```bash
npx @_davideast/stitch-mcp@latest screens -p <project-id>
```

### Get a Specific Screen

```bash
npx @_davideast/stitch-mcp@latest tool get_screen -d '{
  "name": "projects/<project-id>/screens/<screen-id>",
  "projectId": "<project-id>",
  "screenId": "<screen-id>"
}' -o raw
```

The response is a JSON object with:

| Field | Description |
|---|---|
| `title` | Screen name |
| `deviceType` | `MOBILE` or `DESKTOP` |
| `width` / `height` | Screen dimensions |
| `htmlCode.downloadUrl` | URL to download the rendered HTML |
| `screenshot.downloadUrl` | URL to download a PNG screenshot |

### Download the Screen HTML

```bash
curl -sL "<htmlCode.downloadUrl>" -o <output-path>.html
```

### View Any Tool's Schema

```bash
npx @_davideast/stitch-mcp@latest tool <tool-name> -s
```

### Other Useful Commands

```bash
# Serve all screens as a local web server
npx @_davideast/stitch-mcp@latest serve -p <project-id>

# Build a static site from all screens
npx @_davideast/stitch-mcp@latest site -p <project-id>

# Check CLI configuration health
npx @_davideast/stitch-mcp@latest doctor

# View all available commands
npx @_davideast/stitch-mcp@latest --help
```

---

## Workflow: Stitch Design to Code

### Step 1: Fetch the screen metadata

```bash
npx @_davideast/stitch-mcp@latest tool get_screen -d '{
  "name": "projects/<project-id>/screens/<screen-id>",
  "projectId": "<project-id>",
  "screenId": "<screen-id>"
}' -o raw
```

### Step 2: Download and read the HTML

```bash
curl -sL "<downloadUrl>" -o <output-path>.html
```

### Step 3: Understand the HTML structure

Stitch outputs a self-contained HTML file with:

1. **Tailwind CSS config** (`<script id="tailwind-config">`) containing:
   - Color tokens (Material Design 3 naming: `surface-container-low`, `on-tertiary-container`, `primary-container`, etc.)
   - Font families
   - Border radius values

2. **Semantic HTML** with Tailwind utility classes that directly map to the design tokens above.

3. **Google Material Symbols Outlined** for icons (referenced via `<span class="material-symbols-outlined">`).

4. **Inline SVGs** for sparklines, charts, and decorative elements.

### Step 4: Extract the design tokens

The Tailwind config block is the single source of truth for the design system. Extract it to configure your project's styling system:

- **Colors**: Map the M3 token names (`primary`, `surface`, `on-surface`, `tertiary-container`, etc.) to your framework's color system.
- **Fonts**: Map `headline`, `body`, `label` font families to your project's typography.
- **Spacing/Radius**: Use the border-radius and spacing values as defined.

**For Tailwind-based projects** (Next.js, Nuxt, Astro, etc.): Copy the `extend.colors` and `extend.fontFamily` blocks directly into your `tailwind.config.js`.

**For CSS-based projects**: Convert tokens to CSS custom properties (e.g., `--color-surface: #f7f9fb`).

**For native mobile projects**: Map tokens to your platform's style constants or theme provider.

### Step 5: Translate HTML to your target framework

The Stitch HTML uses standard Tailwind + HTML. Here's how to approach conversion for different stacks:

#### Web Frameworks (React, Vue, Svelte, Angular, etc.)
- The HTML structure can be used almost directly
- Copy Tailwind classes as-is if your project uses Tailwind
- Replace `<a>` tags with your framework's router links
- Replace Material Symbols with your icon library of choice (Lucide, Heroicons, etc.) or keep Material Symbols

#### Mobile Frameworks (React Native, Flutter, SwiftUI, Kotlin Compose, etc.)
- Map HTML elements to native equivalents (`<div>` to `View`/`Container`/`Column`, `<span>` to `Text`, etc.)
- CSS Grid layouts become flex-based layouts or platform-specific grid systems
- `hover:` states don't apply on mobile; use press/tap feedback instead
- `backdrop-blur` and glassmorphism may need platform-specific implementations
- `position: fixed` becomes absolute positioning with z-index
- SVGs may need a platform-specific SVG library

#### Static Sites / Server-Rendered
- The HTML can be used with minimal changes
- Add Tailwind CDN or install Tailwind locally
- Replace interactive elements with your preferred JS approach

### Step 6: Handle responsive layouts

Stitch generates separate screens for different device types (`MOBILE` vs `DESKTOP`). Fetch both and implement responsive switching:

- Use CSS media queries (web), or
- Use a screen-size detection hook/utility (mobile), or
- Use your framework's built-in responsive system

---

## Stitch Screen URL Format

Screens are referenced via URLs in this pattern:
```
stitch.withgoogle.com/projects/<project-id>/screens/<screen-id>
```

The `project-id` and `screen-id` are the values you pass to the CLI commands.

---

## Tips

- **Always fetch both mobile and desktop screens** when available, to build fully responsive implementations.
- **The Tailwind config is identical across screens** in the same project, so you only need to extract tokens once.
- **Save downloaded HTML files** to a local directory (e.g., `architecture/stitch-screens/`) for reference and to avoid re-fetching.
- **Material Symbols Outlined** icons use a `font-variation-settings` system for fill, weight, grade, and optical size. Check the class and inline styles on icon elements for the intended variant.
- **Stitch designs are pixel-accurate** — the HTML output is production-quality Tailwind that can be referenced for exact spacing, font sizes, and color usage.
