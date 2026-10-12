# Homepage Journey Restructure (Prompt 2)

Reorder and refine the existing homepage. No rebuild, no new framework, no changes to payments, registration, prices, database records or unverified facts (awards, ratings, reach, history, dates stay as they are).

## Visitor journey

```text
Discover -> Understand -> Feel -> Trust -> Get involved -> Stay connected -> Act
 (Hero)     (Intro)     (Carnival) (Story)  (3 paths)      (Recent)        (Final CTA)
```

A first-time visitor learns who Seagull is in the first two screens, sees genuine carnival media, gains confidence from leadership and history, then picks one clear path: join, partner, or follow/vote.

## Proposed homepage order

| # | Section | Visitor question | Primary CTA -> destination | Secondary | Source |
|---|---|---|---|---|---|
| 1 | Hero: Discover | What is Seagull? | Join the Band -> /join | Vote for Seagull -> /vote (text-style) | Existing hero + static nine-ladies image; add one line linking Seagull to Carnival Calabar |
| 2 | Introduction: Understand | Who are they and why do they matter? | Read our story -> /about | none | New short intro block; Quick Facts strip (Founded 2004, 500+, Calabar, 20+ Years) moved inside it |
| 3 | Experience: Feel the Carnival | What is it like? | Explore the Gallery -> /gallery | Carnival Experience -> /carnival-experience | Existing "On the streets of Calabar" image band, plus 3 genuine gallery photos and the credited BIPORAL King and Queen film |
| 4 | Story and Credibility: Trust | Can I trust them? | Meet our leadership -> /about | Our history -> /history, Awards -> /awards (small links) | Existing Senator Ita-Giwa portrait and Leadership section, kept short |
| 5 | Participation: Get Involved | How can I take part? | Three separate cards, each with one CTA | none | New three-card block reusing existing styles: Become a member -> /join; Partner with us -> /sponsorship (replaces the standalone partnership strip); Vote and follow -> /vote |
| 6 | Recent Activity: Stay Connected | What is happening now? | Read the BIPORAL story -> /stories/biporal-banana-island | All news -> /news | Existing BIPORAL feature ("What we've been up to"), Upcoming Events with countdown, member spotlights, social follow section. Labels use "Past", "Upcoming" and dates already on the site |
| 7 | Final CTA: Take Action | What should I do next? | Join the Band -> /join | Talk to us about partnership -> /contact (text link) | Merge the existing crimson Contact Us block and the newsletter sign-up into one calm closing section |
| 8 | Footer | Where is everything? | n/a | n/a | Existing footer: group links (Explore / Get Involved / Contact), add official socials, confirm the logo is clearly visible |

## Removed from the homepage (pages stay)

- Standalone Gallery CTA block (moved into section 3)
- Standalone partnership strip (moved into section 5)
- Separate newsletter section (moved into section 7)

Repeated "Learn more" labels become descriptive labels like the ones above.

## Components reused or modified

- `src/routes/index.tsx`: reorder sections; add Intro and Participation blocks; merge Contact and Newsletter
- `HeroMedia`, `QuickFactCard`, `CountUp`, `CarnivalCountdown`: reused as they are
- `ThisWeekSection` and `SpotlightsSection` (LivingSections): reused in section 6
- BIPORAL film viewer and `src/assets/biporal.ts` / `images.ts`: reused for genuine media in section 3
- `SocialConnect`, `NewsletterForm`: reused in sections 6 and 7
- `Footer.tsx`: regroup links, add participation and social links, check the logo shows clearly
- `Nav.tsx`, all other pages, payments and the admin area: unchanged

## Technical notes

- Every CTA points to a route that already exists (/join, /vote, /about, /history, /awards, /gallery, /carnival-experience, /sponsorship, /news, /contact, /stories/biporal-banana-island)
- Homepage head metadata stays; no unverified claims are added
- Verify on desktop and mobile: every CTA works, nothing overflows, no console errors
