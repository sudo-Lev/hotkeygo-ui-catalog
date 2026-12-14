# hotkeygo UI catalog

A standalone, interactive, local-first browser companion to the native HotkeyGoUI design system. The catalog is a React interpretation of the SwiftUI components, not the native components themselves. The macOS implementation and `hotkeygo/docs/HOTKEYGO_UI.md` remain the source of truth.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm test
npm run dev
```

Open the address printed by Vite. Run `npm run build` to generate the static site in `dist/`; `npm run preview` serves that build locally. The relative base path allows the build to be hosted under a subpath. No native checkout, service, API key, account, analytics, or backend is required. All required assets and license notices are included in this project.

## Keep it aligned

When changing a native component, compare its Swift source and `docs/HOTKEYGO_UI.md` with the corresponding example here. Browser interaction and system symbols cannot reproduce all AppKit behavior, focus handling, VoiceOver behavior, or exact native rendering; validate those in the macOS app. The catalog does not sync from Swift automatically.

Product wordmarks and favicon are copied from `hotkeygo/brand-assets/`; curated Phosphor icons and JetBrains Mono are copied from the macOS app. The Phosphor MIT license is in `licenses/PHOSPHOR-MIT.txt`. Preserve the source project's `docs/third-party/` license notices when distributing these assets.

## Coach and event notices

The interactive coach lives only on the Coach page. Its transitions use Motion and respect the Reduce Motion control and the system preference. The Event notices section previews onboarding completion, Advanced activation, missing selection, and missing Accessibility access. These examples do not change app settings or subscription state.

## Agent reference and typography

Start with [AGENTS.md](AGENTS.md), then read [the UI system field guide](docs/UI_SYSTEM.md) and [the audit and known gaps](docs/AUDIT.md). The Agent reference route provides a concise source map. `npm test` checks this project independently. To compare faces, icons, and wordmarks with the native app, run `npm run check:native` with a checkout at `../hotkeygo`, or set `HOTKEYGO_ROOT` to its path.

Typography uses locally bundled Geist for the catalog and Geist Mono for shortcuts. Native macOS interface text uses the system face; shortcut keys use Geist Mono Medium with system fallback for missing modifier symbols. The Geist wordmark is an outlined asset from the brand kit. Font licenses are in `licenses/`.

## Static hosting

The build is a static site: upload the contents of `dist/` to a static host. The Vite configuration uses relative asset paths, so it can also run under a repository subpath. Hash-based routes work without server-side route rewrites. The native repository is not required on the host.
