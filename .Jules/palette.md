## 2024-05-24 - Dynamic Accessible Names for Icon-Only Toggles
**Learning:** Icon-only toggle buttons (like mute/unmute) completely fail for screen readers if they lack `aria-label`. When the icon changes based on state, the accessible name and tooltip MUST also update dynamically to reflect the *action* that will occur, rather than the current state (e.g. if muted, label should be "Unmute microphone").
**Action:** Always bind `aria-label` and `title` to the same state variable controlling the icon logic for toggle buttons to ensure the visual and accessible layers are synchronized.
