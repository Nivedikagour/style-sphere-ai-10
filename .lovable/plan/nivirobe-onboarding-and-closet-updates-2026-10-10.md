# NIVIROBE onboarding and closet updates

## What will change
- Add a short, step-through introduction and personalization form after signup; save the answers to the user's profile and include them in the existing Gemini styling prompt.
- Split the wardrobe into owned and online finds, with album, camera, web, and product-link entry points. Product links are saved without asking users to sign in to third-party shops.
- Keep saved outfits in the cloud and available only in Outfits; Try-On continues to use the full wardrobe.
- Add signed-in, email-scoped read-only sharing so invited friends can browse a shared closet.

## Implementation
- Extend the profile and wardrobe tables with additive nullable/defaulted fields and create an RLS-protected share table through a Cloud migration.
- Add a protected onboarding route and shared-closet route, update wardrobe and outfit UI, and wire personalization into the current stylist call.
- Preserve the existing cream/beige visual language and mobile-first layout.

## Technical details
- The onboarding completion flag will let new accounts be routed into setup while existing completed profiles bypass it.
- Share access will be checked in database policies, not trusted from client-side state.
