# IvyPandit optimization — 8 December 2026

Scope: all sixteen sections of the December 8 website review. Existing URLs and original material are retained; the optimization branch is separate from main. Code changes do not imply production deployment or completed QA.

| Review item | Implemented in branch | Remaining acceptance criteria / dependency |
|---|---|---|
| 1–2 Overall identity and editorial integrity | Four learning pathways, existing motto, independent platform, explicit evidence and hypothesis distinctions | Review copy and visual rendering |
| 3 Homepage | New headline, four gateways, stroke lecture, current November newsletter, removal of duplicate founder introduction, links to scholarship | Mobile and desktop preview; verify Beehiiv signup; validate visual contrast |
| 4 Architecture | Academy, Medicine, Research programmes, searchable library, existing section distinctions and URLs retained | Navigation usability test |
| 5 Page-by-page optimization | Links and improvements to homepage, lectures, about, research, Śāstra, articles, publications, evidence, questions, speaking, newsletter, news, collaboration, language gateways | Full crawl, link and redirect verification; make additional content metadata consistent |
| 6 Neurology | Two dedicated watch pages, videos, objectives, original trilingual study notes, glossary, diagram, questions, text downloads, references, next/previous, disclaimer, progress | Review Sanskrit medical terms and clinical content; obtain verified transcripts, original slides, video upload dates and durations; add future modules after recording |
| 7 Academy | Eight study pathways, existing text resources, explicit planned status | Build full Dhvanyāloka, Kāvyaprakāśa, Rasagaṅgādhara, grammar and Darśana lessons from approved texts; supply notes, sources, quizzes |
| 8 YouTube reuse | Search selected existing lectures, two companion pages, reusable guide pattern | Verify video titles, dates, language, duration, difficulty, transcripts and rights; curate 25–50 priority recordings, then create companion pages, Shorts, newsletter and social material |
| 9 SEO | New page metadata, canonical sitemap additions, robots code already exists, language alternates, site Person and WebSite markup already present, new breadcrumb and article schema, basic VideoObject, lazy loading, focus styles, skip link, reduced motion, Devanagari fallback | Search Console ownership/index coverage; live robots and sitemap; check canonical and reciprocal hreflang; Rich Results validation (uploadDate missing on video until verified); unique metadata for all old routes; Lighthouse mobile/desktop, WCAG keyboard/contrast audit, image optimization WebP/AVIF, full link and redirect audit |
| 10 Multilingual | Localized Hindi and Sanskrit neurology gateways; matching featured links from localized homepages | Translate remaining priority landing pages, articles, navigation and lesson notes; expert linguistic review |
| 11 Professional profile | International training timeline and founder identity, Scholar/publication and printable biography links | Verify final appointments, ORCID and editorial roles; obtain approved current CV and downloadable biography |
| 12 Research programmes | Five independent theme pages with explicit status, questions, existing scholarship and collaboration links | Add verified projects, publications and collaborators; no invented funding, results or endorsements |
| 13 Returning audience | Newsletter archive and existing Beehiiv signup promoted, WhatsApp connection, newsletter calls to action on lessons and articles | Test external subscriptions, newsletter events and analytics; only publish approved new issues |
| 14 Institutional engagement | Global Forum concept and speaking/collaboration forms (mailto, no server collection) | Confirm consent for advisory group, partnerships and scholars; optionally configure authenticated form service and privacy updates |
| 15 90-day plan and measurement | Existing Vercel Analytics retained; tracker establishes release checks and workstreams | Capture baseline Search Console, Vercel and YouTube Analytics, measure traffic, indexing, retention, downloads, completion, subscribers, inquiries, mobile speed and broken links; no fabricated targets or numbers |
| 16 Brand architecture | Academy, Medicine, Research, Digital Library and Global Forum are functional navigation concepts | Verify branding after preview; do not imply formal accreditation or institutional endorsement |

## Release gate
- Review the pull request and ensure all newly added routes resolve in the deployment preview.
- Run npm install and npm run build; inspect TypeScript and lint failures.
- Inspect each route on desktop/mobile; test keyboard navigation, languages, filters, download links, videos, mailto and Beehiiv.
- Inspect canonical URLs, sitemap.xml, robots.txt, structured data and links; confirm redirects preserve existing traffic.
- Confirm no sensitive content, claims of affiliations or unpublished findings; obtain clinical and Sanskrit editorial review.
- Merge only after build/preview checks pass. Verify production deployment and rollback path.
- Record baseline metrics and repeat the review at 30, 60 and 90 days.

## Editorial template for each new lecture
Verified title, video ID, publication date, actual language/duration, source attribution, one permanent watch URL, learning objectives, separately labeled original notes or verified transcript, translations, glossary, accessible illustrations, study guide/slides, quiz, references, prior/next links, related article/evidence, newsletter announcement and accurate video metadata. Use this template for priority recordings; never label generated notes a transcript or invent metadata.
