## 2026-07-01 - Accessible Selection States
**Learning:** Interactive elements that act as toggles (like selectable cards in a hand) should use `aria-pressed` to announce their current selection state to screen readers.
**Action:** When implementing custom toggleable UI elements (e.g., selectable cards or custom checkboxes), ensure `aria-pressed` is used along with an appropriate `aria-label` to provide context.
