## 2025-05-24 - Accessibility requirement for custom Popovers
**Learning:** Found that our internal `PopoverTrigger` pattern frequently leaves its child triggers without programmatic context, particularly when wrapping icon-only components.
**Action:** When working with Popovers wrapping generic Icon components (like Smile or Mic), ensure the trigger button explicitly receives screen-reader labels to bridge the context gap.
