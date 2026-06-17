## 2026-06-17 - PopoverTrigger Missing Context
**Learning:** The `PopoverTrigger` pattern with `asChild` wrapping generic icon-only buttons leaves them without programmatic context for screen readers if the inner element doesn't have an `aria-label`.
**Action:** Always verify that `aria-label` (and optionally `title`) are passed directly to the nested trigger button or underlying element, particularly for generic icon components like `Smile` or `Mic`.
