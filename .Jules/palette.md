## 2024-05-30 - Missing Accessible Names for Icon-Only Buttons
**Learning:** Found a pattern of icon-only buttons (like the VoiceChat mute button) missing `aria-label` and `title` attributes. This causes issues for screen reader users and users needing tooltips for context.
**Action:** When adding or reviewing icon-only buttons, ensure they always have an `aria-label` for screen readers and a `title` for tooltips, and make sure these attributes dynamically update if the button represents a togglable state.
