# UI catalog audit — 2026-12-14

## Scope and confidence

This review inspected the catalog's React/CSS and the native design-system, Settings, onboarding coach, notice, face, plan-meter and related documentation sources. It reconciles several observed mismatches but is not a pixel-parity certification. Browser tests cannot establish native window activation, Accessibility, focus restoration or exact SwiftUI rendering; a side-by-side native visual pass is still needed for those claims.

The following qualitative ratings use 0 (missing) to 4 (well supported), and reflect reviewed evidence rather than a formal accessibility or compliance assessment.

| Dimension | Rating | Evidence and limitation |
| --- | --- | --- |
| Source-of-truth and handoff | 3/4 | Native source map, catalog entry point and explicit ownership documented; synchronization remains manual. |
| Coverage | 2/4 | Major components, faces, notices and compositions are shown; many native states and full flows remain absent. |
| Visual fidelity | 2/4 | Several specific differences were fixed from source; comprehensive native side-by-side parity is unverified. |
| Interaction and accessibility | 2/4 | Controls support local interaction and reduced motion; native panel behavior and full assistive technology coverage need macOS validation. |
| Regression protection | 1/4 | Optional native checks compare faces, icon assets, and wordmarks; other copied values and visual states have no automated cross-project parity check. |

## Prioritized gaps

1. **Manual drift.** Catalog colors, faces, copy, control behavior and example states are independently duplicated. The optional native checks cover open face expressions, icon assets, and wordmarks; other data can become stale. For every native change, compare the affected Swift and documentation with the catalog; consider a generated manifest or additional source-based checks when the native data has a stable export.
2. **Native visual and behavior verification.** The web catalog is a recreation. Native focus and window positioning, non-activating panels, accessibility, electric trace, exact geometry and motion are not demonstrated by browser checks. Run light/dark side-by-side screenshots and keyboard, mouse, VoiceOver and Reduce Motion checks on the macOS app before claiming parity.
3. **Incomplete compositions.** Actions and Peek are simplified examples, language choices are limited, and Settings does not implement shortcut recording, full plan states or the permission flow. Menu status and plan are illustrative. Notices do not open system settings. Extend from current feature source as those flows are needed.
4. **Incomplete catalog.** The palette is a subset; some paywall, language picker, seasonal and other states are absent. The semantic icon inventory now includes product and utility icons. `hotkeygo/docs/HOTKEYGO_UI.md` still correctly lists the absence of an app-local visual gallery; this separate web catalog does not close that gap.
5. **Maintenance and accessibility.** React and CSS are concentrated in a few files; radio-like web examples use pressed buttons rather than reproducing every native radio semantic. Native and browser accessibility need independent review. There is no cross-project visual CI.

## Corrections in this audit

The coach is now limited to its own interactive route, with no following guide on other routes. The raised light canvas was aligned with `DesignSystem.swift`, the 20/30 free usage example uses the native warning color, the Settings model example defaults to Claude Haiku 5.5, and relevant Settings copy and the Ready face were aligned to the native source. The native component catalog's stale theme-preview description was corrected to describe the full-tile appearance previews. These targeted fixes do not imply every state is identical.

Typography uses Geist and Geist Mono locally under SIL OFL. The native interface uses the macOS system face, while shortcut keys use Geist Mono Medium with system fallback for missing modifier symbols. The wordmark was rebuilt with Geist 700 outlines while retaining the brand-kit key silhouette.

## Repeatable checks

Run `npm test` and `npm run build` in the catalog. Run `npm run check:native` separately when the native checkout is available. Review the routes in both themes, exercise keyboard and mouse controls and Reduce Motion, and verify small viewport behavior. For native parity, run the macOS app and check the corresponding surfaces, including non-activating panels, without inferring the result from a browser preview. Record observed results in the handoff rather than assuming any check passed.
