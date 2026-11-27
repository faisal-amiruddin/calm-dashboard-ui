# Calm Dashboard UI

A reusable AI agent skill for building compact, responsive dashboards with neutral surfaces, clear data tables, focused navigation, and polished motion.

Use the same visual language across a new project without rebuilding its design decisions from scratch. The skill includes instructions, implementation references, framework-independent CSS, and an interactive component preview.

![Calm Dashboard UI component preview in dark mode](assets/preview/desktop-dark.jpg)

## What it covers

- Light and charcoal dark themes with a configurable accent.
- Expanded/collapsed sidebars and mobile navigation drawers.
- Consistent page heads, actions, panels, metrics, tables, and tabs.
- Aligned search/filter toolbars, single/multiple selects, and form fields.
- Desktop dialogs that become mobile bottom sheets.
- Open/close animations, focus restoration, reduced motion, and dropdown flicker fixes.
- Stable filtering, pagination, selection semantics, and realistic empty/error states.

Green is the supplied accent, not a product restriction. The CSS separates a bright accent from the deeper action fill so primary buttons keep readable white labels. Dark surfaces stay neutral.

## Use with an agent

The entry point is [`SKILL.md`](SKILL.md), using the [Agent Skills format](https://agentskills.io/specification). Keep the whole folder together: references and starter assets are linked by relative path.

### Codex

Copy this folder to a project or personal skill directory:

```text
your-project/.agents/skills/calm-dashboard-ui/
```

Or use `~/.agents/skills/calm-dashboard-ui/` for personal use across projects. Invoke it with:

```text
Use $calm-dashboard-ui to build a responsive inventory dashboard.
Use the existing stack and adapt the accent to blue.
```

These are local discovery locations described in the [official Codex skill documentation](https://learn.chatgpt.com/docs/build-skills). Automatic discovery depends on the host and its configuration; this repository does not install itself.

### Claude Code

Copy the folder to `.claude/skills/calm-dashboard-ui/` in the project, or `~/.claude/skills/calm-dashboard-ui/` for personal use. Then invoke:

```text
/calm-dashboard-ui
Build the account management screens using the current project stack.
```

See the [official Claude Code skill documentation](https://code.claude.com/docs/en/skills) for supported locations and invocation behavior.

### ChatGPT and other agents

If the host supports Agent Skills, use its documented skill import/discovery mechanism. Otherwise give the agent `SKILL.md` and the references/assets relevant to the task. A plain prompt works when the agent can read the folder:

```text
Read calm-dashboard-ui/SKILL.md and use its linked references to implement
the UI for this project. Keep existing behavior and technologies.
Use a neutral dark theme, responsive navigation, aligned filters, and
the documented dropdown/dialog animation lifecycle.
```

Contoh dalam bahasa Indonesia:

```text
Baca SKILL.md dari skill calm-dashboard-ui dan terapkan pada project ini.
Ikuti aturan sidebar, tabel, dropdown, drawer mobile, dark mode, dan animasinya.
Gunakan primary blue, pertahankan stack dan fitur yang sudah ada.
```

Do not assume that attaching a folder automatically installs a skill in every chat product. Native skill integration and file access differ between hosts. The instructions are portable; provider integration has not been tested on every agent.

## Preview the components

No npm packages or backend are required. Use a modern browser with native dialog and popover support.

From this repository's root:

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8765/assets/preview/). It includes theme switching, collapsible navigation, mobile drawers, a filterable/paginated table, multi-select filters, tabs, a member form with a nested custom select, and a confirmation example. All records are fictional and reset on reload; only the chosen preview theme is stored locally.

Use `assets/calm-dashboard.css` as a starting point, or map its tokens into the existing component system. Read the implementation notes before copying interactions. The preview is a small reference, not a full production component library or a backend/authentication system.

## Repository contents

```text
calm-dashboard-ui/
├── SKILL.md
├── agents/openai.yaml
├── references/
│   ├── design-system.md
│   ├── components.md
│   ├── motion-and-overlays.md
│   └── verification.md
├── assets/
│   ├── calm-dashboard.css
│   └── preview/
│       ├── index.html
│       ├── app.js
│       └── desktop-dark.jpg
├── README.md
└── LICENSE
```

`agents/openai.yaml` is optional host metadata; agents that do not use it can ignore it. The core instructions have no hard dependency on one AI model, framework, browser tool, or external service.

## Publishing and adaptation

The folder is prepared as a standalone repository. Publish its contents under your own GitHub account when ready; nothing in the skill publishes or installs automatically. The skill includes no original application data, credentials, institutional logo, uploaded audio, or bundled vendor fonts.

Adapt the accent and product copy while retaining the spacing, hierarchy, responsive behavior, and overlay lifecycle. If a user's explicit requirements differ, follow those requirements rather than treating the defaults as universal rules.

Licensed under [MIT](LICENSE). The license applies to the files in this repository; third-party fonts, icon libraries, or application assets added later retain their own terms.
