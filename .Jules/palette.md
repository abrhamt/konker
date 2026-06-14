## 2025-02-23 - Added accessible names to icon-only buttons
**Learning:** Icon-only buttons using generic components like Smile, Mic, MicOff and wrapper components like PopoverTrigger and TooltipTrigger lack accessible names by default. Without explicit `aria-label` or `title` attributes, screen readers may announce them as unlabelled buttons or read the component name (e.g. "Smile").
**Action:** Always provide explicit `aria-label` and `title` attributes to icon-only buttons, even when they are wrapped in structural components like PopoverTrigger.
