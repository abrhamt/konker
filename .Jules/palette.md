## 2024-05-27 - Disabled Button Tooltips & Input Accessibility
**Learning:** The primary call-to-action ("Start Game") was disabled by default without explaining the prerequisite (entering a name), which can confuse users. The main player name input also lacked screen-reader accessibility.
**Action:** Always provide a `title` or tooltip for disabled buttons explaining the required action, and ensure all inputs have an `aria-label` or linked `<label>`.
