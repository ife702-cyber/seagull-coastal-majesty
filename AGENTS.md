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
- Centralize original carnival photograph pointers with dimensions and factual captions in a dedicated media module so hero and gallery share unchanged high-quality sources.

- The "Ask Seagull" visitor assistant builds its knowledge from the site's own page and content source files at request time, so answers stay in sync with published content without a separate knowledge store.
- Assistant conversations are stored server-side only (no public read access); visitors are identified by a random conversation ID kept in their browser.
- Keep unconfirmed partnership records in a dedicated non-public content module, never imported by public pages or assistant knowledge, so records survive removal without leaking claims into answers.
- Public membership counters use the shared membership constant so verified count corrections stay consistent.
- Inner pages set their mood via the PageHeader `tone` prop (costume-colour tokens in styles.css); keep shared typography, ribbon and layout so the brand stays cohesive.
