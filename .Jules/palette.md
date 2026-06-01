## 2026-06-01 - Accessible Icon Buttons
**Learning:** Icon-only buttons (like those using `lucide-react` components inside a `Button` component) lack accessible names by default, leading to poor screen reader experiences. This is a recurring pattern in the codebase that needs proactive addressing.
**Action:** Always add explicit `aria-label` (and optionally `title`) attributes to any button that only contains an icon.
