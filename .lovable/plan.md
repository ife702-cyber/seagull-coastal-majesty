# BIPORAL editorial story

## Build
- Add the uploaded BIPORAL photos and six videos through the existing site asset system, using the 2:15 vertical edit as the featured film and a strong supplied frame as its poster.
- Create `/stories/biporal-banana-island` as a dedicated cinematic editorial page within the current crimson, gold, ivory, Cormorant Garamond, and Inter visual language.
- Structure the page around the hero, vertical featured film, Arrival, Performance, People, Calabar in Lagos, and closing sections, using staggered supplied media and restrained reveal motion.
- Add the story as the dominant feature in “What We’ve Been Up To,” as the newest item in News & Stories, and as a dedicated mixed-media Gallery collection grouped by Performance, Behind the Scenes, People, and The Night.
- Add subtle breadcrumb navigation, gallery and social calls to action, complete page metadata, structured article data, and sitemap inclusion.

## Media treatment
- Preserve the featured film’s native vertical ratio and controls; never autoplay it with sound.
- Keep videos uncropped in the story viewer, use posters and metadata preload for performance, and lazy-load supporting media.
- Use only the supplied BIPORAL media. No generated or placeholder imagery.

## Verification
- Check the story, homepage feature, News entry, Gallery collection, media playback, and links in desktop and mobile browser sizes.
- Fix cropping, spacing, wrapping, overflow, console errors, and any regressions shown by the project build.

## Technical details
- Reuse `PageShell`, existing semantic design tokens, the shared social links, and TanStack file routes.
- Keep BIPORAL media definitions centralized so the story, homepage, News, and Gallery reference the same assets.
