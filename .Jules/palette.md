## 2024-11-13 - Added ARIA label to Emoji Picker Button and Search Input
**Learning:** Icon-only buttons using lucide-react components lack accessible names by default. Inputs must also have `aria-label` or related attributes.
**Action:** Always add `aria-label` and optionally `title` attributes for tooltips on icon-only buttons to improve accessibility and user experience.
