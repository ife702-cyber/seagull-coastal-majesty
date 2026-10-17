<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep event editorial media centralized in dedicated asset modules so homepage, story, news, and gallery references stay consistent.
- Centralize original carnival photographs with dimensions and factual captions; discover appended `carnival-collection/*.photo.json` records and asset pointers with eager Vite globs so the homepage and Gallery use the same complete collection without page-code changes. Load neighbouring slider sources progressively and retain visited sources to reduce initial bandwidth without removing slides.

- The "Ask Seagull" visitor assistant builds its knowledge from the site's own page and content source files at request time, so answers stay in sync with published content without a separate knowledge store.
- Assistant conversations are stored server-side only (no public read access); visitors are identified by a random conversation ID kept in their browser.
- Keep unconfirmed partnership records in a dedicated non-public content module, never imported by public pages or assistant knowledge, so records survive removal without leaking claims into answers.
- Public membership counters use the shared membership constant so verified count corrections stay consistent.
- Public voting actions use shared voting link constants from the content module so every location has one exact destination and consistent new-tab behavior.
- Inner pages set their mood via the PageHeader `tone` prop (costume-colour tokens in styles.css); keep shared typography, ribbon and layout so the brand stays cohesive.
- The membership journey deck cycles its eight existing informational steps independently of all image collections; keeping the step text and links on the cards preserves the registration workflow.
- Videos play through the shared QualityVideo player; extra resolutions are listed only for real lower renditions of full-HD originals, so the quality menu never shows a resolution the file doesn't have.
