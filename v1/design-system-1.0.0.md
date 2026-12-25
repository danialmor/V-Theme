# Theme Design System 1.0.0

This opt-in extension uses the existing Theme v1 colour and font tokens; it does not overwrite the original engine, base CSS, identity or any connected project.

The lab previews three template families, three layout styles, three component densities and three icon treatments. A validated version-1 JSON profile stores only preset identifiers. Local profile changes retain a bounded history for undo and baseline restore.

For a new project, load the versioned CSS and JS, call `ThemeDesign.apply(document.documentElement, profile)`, and use the scoped `vd-*` components. Existing projects should use a deliberately reviewed adapter. A global rollout requires separate compatibility tests and a version pin per app; roll back to the last approved asset path and profile.

All demo components and icons are original. TailAdmin, Tabler and HeroUI are potential reference libraries, not imported dependencies. Check their licenses before using any of their code or assets.

Version 1.0.0 is a stable additive extension. Future breaking changes get new filenames; keep this release available.
