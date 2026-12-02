# Photo change — mountain picture

The image is `/public/images/sudhir-mountains.webp` (the mountain scene in the ABOUT section of `pages/index.jsx`).

**Note:** This ZIP retains the original photo. The requested skin retouch and additional snow have not been applied. For faithful photo editing, use an image editor that supports image-to-image edits with masking.

Suggested edit instruction:
> Edit the supplied mountain portrait while preserving the person's face, expression, sunglasses, hairstyle, pose, skin tone, jacket, and body proportions. Even out facial skin gently by reducing small blemishes and harsh tonal inconsistencies, while keeping natural texture and pores. Add more realistic settled snow across the distant mountain slopes and ridgelines; preserve existing rock geometry, lighting, perspective, sky, buildings, and the person in the foreground. No face reshaping, artificial skin whitening, plastic smoothness, or subject distortion. Keep the landscape photographic and realistic.

Export the edited image as **WebP** with filename `sudhir-mountains.webp`, then overwrite `public/images/sudhir-mountains.webp`. If instead you export JPEG/PNG, update the image path in `pages/index.jsx`.

Restart `npm run dev` only if hot reload does not pick up the asset change. If the browser shows the old picture, hard refresh (`Ctrl+Shift+R`) or rename the file and update its reference. Commit and push to the connected GitHub repo for Vercel to redeploy.
