## 2024-05-24 - Accessibility improvements for icon buttons
**Learning:** Icon-only buttons wrapping generic icons (like `Smile` or `Mic`) need explicit `aria-label` or `title` attributes for programmatic context.
**Action:** Always verify components that render a generic `<Button size="icon">` pattern, particularly within triggers like `<PopoverTrigger>`, to ensure screen readers can announce the component's purpose.
