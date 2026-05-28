## 2024-05-28 - Accessible Toggle State on Non-Traditional Inputs
**Learning:** Using `aria-pressed` effectively communicates the selected/toggle state of non-traditional interactive elements (like the playing cards in GameBoard) to screen readers, where traditional radio/checkbox semantics aren't a visual fit.
**Action:** When creating custom toggleable UI elements that don't map neatly to native inputs (like select cards, tag chips), apply `aria-pressed` combined with descriptive `aria-label`s to ensure robust accessibility.
