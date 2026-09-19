# Personalized avatar and password controls

## What will change
- Add a clear eye icon inside password fields so users can show or hide their password during sign in, sign up, and password reset.
- Replace the current basic mannequin with a refined, full-body fashion avatar inspired by the attached neutral-toned reference: softer anatomy, natural pose, dimensional face, hair, hands, shoes, garment drape, and grounded studio lighting.
- Expand “Describe myself” to capture visible likeness details such as face shape, hairstyle, hair color, eye shape, eye color, and optional facial-feature notes alongside body measurements.
- Show the personalized avatar consistently in Try-On, saved outfits, and recent looks.
- Update the avatar setup wording so video users understand their scan is the preferred likeness source, while description users can tune facial details manually.

## Important limitation
The current video flow only uploads the recording; it does not yet contain a true photorealistic video-to-3D reconstruction service. This update will make the in-app avatar substantially more polished and personalized from saved measurements and facial choices, without falsely claiming a photographic clone. A true face-matched 3D mesh would require a dedicated avatar-generation service and its API.

## Technical details
- Extend the profile shape and schema with optional facial appearance fields.
- Rebuild the existing vector avatar renderer while preserving garment-slot compatibility.
- Keep the cream/beige palette, minimal mobile layout, and glass only for layout containers.
- Validate the login, setup, Try-On, outfit history, and mobile views after implementation.
