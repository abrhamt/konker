## 2024-05-24 - Toggleable Playing Cards Accessibility
**Learning:** Custom toggleable UI elements like selectable playing cards need explicit state announcements for screen readers, as visual cues alone (like a "selected" CSS class) are inaccessible.
**Action:** Always use the `aria-pressed={isToggled}` attribute in combination with a descriptive `aria-label` when building custom selection interfaces in this design system.
