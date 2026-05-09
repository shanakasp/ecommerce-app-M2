# Plans / next steps

## 1) Full-site red/black consistency pass
Right now, the most visible elements were updated:
- Header
- Footer
- Home hero + new promo banner

Next improvement (if you confirm it’s required by the video):
- Apply red/black styling to the main content blocks across pages:
  - `client/src/pages/Products.tsx`
  - `client/src/pages/ProductDetail.tsx`
  - `client/src/pages/Cart.tsx`
  - `client/src/pages/Wishlist.tsx`
  - account pages under `client/src/pages/account/*`

## 2) Footer “everything” alignment
To fully satisfy “add everything from the video”, we should:
- verify the exact footer sections/items shown in the reference
- update `client/src/components/Footer.tsx` accordingly

## 3) Replace approximate banner with exact reference
If the banner in the video has exact:
- layout proportions
- exact text
- additional CTA buttons

then we can adjust the `Home.tsx` banner section to match it precisely.

## 4) Future-proof theming
Optional but recommended:
- introduce a theme system using CSS variables (red/black vs default)
- so future requests become configuration-only rather than editing many Tailwind classes

## 5) QA checklist
- Ensure all footer links navigate correctly
- Verify responsive behavior:
  - mobile header layout
  - banner stacking
  - footer columns collapsing

