# UI system field guide

This guide connects the browser catalog to the actual product. Paths prefixed with `hotkeygo/` refer to the separate native repository, when available. This project has no runtime, build, or default test dependency on that checkout. Native source and `hotkeygo/docs/HOTKEYGO_UI.md` take precedence over this manually maintained guide and the browser preview.

## Product and boundaries

hotkeygo is a fast, unobtrusive macOS menu-bar utility. Fix (`⌥⌘X`) makes minimal corrections and replaces the selection; Actions (`⌥⌘A`) performs a selected transformation; Peek (`⌥⌘Z`) is read-only. Shortcuts in the catalog are defaults, not necessarily a user's current bindings. Native selection handling, replacement, focus, clipboard policy, privacy and transport rules are in `hotkeygo/AGENTS.md` and `hotkeygo/ARCHITECTURE.md`. Never send real selected text from a catalog example.

## Source map

| Area | Native source | Catalog routes and coverage |
| --- | --- | --- |
| Color, typography, geometry and motion | `HotkeyGo/Core/DesignSystem/DesignSystem.swift`, `HotkeyGoUI.swift`, `docs/HOTKEYGO_DESIGN_BLUEPRINT.md` | Colors and Typography show a subset, not a generated token export. |
| Buttons | `HotkeyGoButtonStyles.swift` | Buttons and Playground recreate common styles and disabled states. Native interactions, trace and geometry require comparison. |
| Toggles, radio tiles, appearance | `HotkeyGoToggleStyle.swift`, `HotkeyGoRadioTileGroup.swift`, `Features/Settings/Presentation/SettingsView.swift` | Selection controls and Settings show interactive examples; appearance previews fill the tile. |
| Shortcuts, chips and badges | `HotkeyGoBadges.swift`, `HotkeyGoUI.swift` and the corresponding feature views | Chips & shortcuts and Onboarding show default shortcuts; they do not record actual bindings. |
| Icons and marks | `HotkeyGoUI.IconName` in `HotkeyGoUI.swift`, `brand-assets/` | Icons & marks shows the semantic Phosphor icon set. Brand files are copied assets, never reconstructed with text. |
| Faces | `HotkeyGoFace.swift` | Faces contains every open expression and example blink/scanning frames. `npm test` checks catalog data locally; optional `npm run check:native` compares open expressions with Swift. |
| Coach | `Features/Onboarding/Presentation/OnboardingCoach.swift` and its surrounding onboarding views | Coach lets users choose example practice phases. Native target anchoring, placement, timing and focus are not reproduced exactly. |
| Event notices | `Core/Presentation/TopNoticePanelController.swift` | Event notices previews four messages and durations. Browser examples cannot verify non-activating panel behavior. |
| Menu, Settings, Actions and Peek | Feature `Presentation/` views; `docs/HOTKEYGO_UI.md` | Compositions are interactive illustrations with incomplete states and behavior. They are not substitutes for the native app. |

## Visual and interaction conventions

Use semantic HotkeyGoUI tokens and icons in native work. Corners are deliberately cut, and a visible edge must follow the actual cut rather than a rectangular border with missing color. Compare the native shape and the specific state before copying CSS. The compact toggle and theme tiles are distinct components, not generic browser switches. Preserve semantic selection, disabled, hover, pressed, keyboard focus and light/dark states.

Faces use fixed-size layout and chromatic offset; reserve room for all glyphs and shadows so the smile and brackets do not clip. Native face animations and loop effects stop when their window is off screen. Respect system Reduce Motion. The web Coach reacts to explicit phase changes and offers a local reduced-motion control; it is not a permanent guide.

The native Ready and Advanced notices follow app appearance and normally dismiss after six seconds. Selection-needed uses a dark surface for 2.4 seconds. Accessibility-needed uses a dark surface and defaults to eight seconds (bounded to five through ten); it opens System Settings and pauses on hover. They are implemented as macOS panels, so verify their actual focus and click behavior there.

## Typography and provenance

Native interface copy uses the macOS system face. Shortcut keys use Geist Mono Medium with system fallback for missing modifier symbols; the expressive native face retains JetBrains Mono ExtraBold. The catalog uses Geist for headings and body, and Geist Mono for shortcuts. The Geist 700 wordmark is supplied as outlined brand-kit artwork; never reconstruct it with live text. The fonts and SIL Open Font License texts are bundled locally, without a font CDN. Geist and Geist Mono support Ukrainian in the bundled files.

## Update workflow

1. Identify the semantic component and read its native implementation, uses and relevant design documentation.
2. Compare the catalog against the relevant native states, including appearance and interaction. Mark any simplification visibly and record gaps in `docs/AUDIT.md`.
3. Change the smallest relevant example and keep original brand and third-party asset licenses intact. Do not invent a control as a substitute for missing native functionality.
4. Run `npm test` and `npm run build`; when the native checkout is available, run `npm run check:native`. Then exercise changed routes in both themes with keyboard, mouse and Reduce Motion. Test native app panels separately when their behavior is in scope. Record what was actually checked.
