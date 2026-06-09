## 2024-06-09 - Icon-only Component Triggers
**Learning:** In the existing generic UI component ecosystem (specifically `VoiceChat.tsx`'s mute toggle and `EmojiPicker.tsx`'s PopoverTrigger), icon-only `Button` elements lack default programmatic names despite using standard Lucide-react icons (`Smile`, `Mic`, `MicOff`).
**Action:** Always verify that interactive icon buttons explicitly pass `aria-label` and `title` attributes on their root interactive element. For popover triggers, this means adding them to the button component itself and ignoring any implicit attributes from children.
