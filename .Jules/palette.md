## 2024-06-20 - Adding ARIA attributes to icon-only buttons with PopoverTrigger
**Learning:** When using generic icon-only buttons with `<PopoverTrigger asChild>` (like `<Smile />` in the EmojiPicker), screen readers lack programmatic context. Adding `aria-label` and `title` to the nested button element provides necessary context.
**Action:** Always provide explicit `aria-label` and `title` attributes on generic icon-only buttons, especially when wrapped in trigger components, to ensure accessibility.
