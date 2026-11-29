# Reading comfort and conversion: what the research says

Compiled 2026-11-29 to choose the design direction (checklist 04). The goal is comfortable reading and
more clicks through to the retailer. Each finding has its mechanism, how strong the evidence is, and
the design rule it leads to. Where the evidence is weak or mixed, this says so.

## Reading comfort

| # | Finding | Mechanism | Evidence | Design rule |
| --- | --- | --- | --- | --- |
| R1 | Readability and comprehension rose steadily with font size up to 18 points; 10–12 points hurt comprehension (Rello, Pielot & Marcos, CHI 2016). | Bigger letters cover a larger visual angle, so each word is recognized well above the acuity and crowding limits, with less effort per fixation. | One well-run eye-tracking study; the best size depends on screen and viewing distance. | Body text 18px on phones (held closer to the eye) and 20px on desktop. Never below 16px for any reading text. |
| R2 | Long lines (about 95–100 characters) are read slightly faster, but readers prefer 45–72 characters. Comprehension stays about the same (Dyson & Kipping 1998; Shaikh & Chaparro 2005). | Each line ends with a return sweep, a long jump back to the left edge that often lands short and needs a correction. Longer lines mean fewer sweeps but harder targets. | Several small studies, consistent on preference, mixed on speed. | Aim for 60–70 characters per line on desktop. Phones land near 40 on their own. |
| R3 | Line spacing has little effect in the normal range; very tight spacing (0.8) hurt comprehension (Rello 2016). | Tight lines crowd the next line into peripheral vision during the return sweep. | Same study as R1. | Line height 1.6–1.65 for body text. |
| R4 | Dark text on a light background beats light on dark for proofreading and small detail (Piepenbrock, Mayr & Buchner 2013–2014). | Proposed: a brighter screen constricts the pupil, which cuts optical blur and sharpens the image on the retina. Later work (Mathôt & Ivanov 2019) finds the pupil effect only near the limit of acuity. | Effect replicated; the mechanism is still a hypothesis. | Light background as the default. Dark mode can come later as an option, not the default. |
| R5 | Serif vs. sans makes no reliable difference to screen reading speed; comprehension results are mixed (Richardson's review; PeerJ CS 2022). | Modern screens render both well enough that letterform detail stops being the bottleneck. | Many studies, mostly null. | Choose the typeface for other reasons: legibility of codes, download size, brand. |
| R6 | Each reader has fonts that suit them better, up to 35% faster between their best and worst; but no font is best for everyone, and preference doesn't predict speed (Wallace et al., TOCHI 2022). | Individual differences in visual processing. | Large crowdsourced study, 16 fonts. | No "magic" font. Favor familiar, open letterforms, and don't pick on taste alone. |
| R7 | Readers scan headings in a "layer cake" pattern when headings are clear, and fall back to an F-pattern, missing content, when they aren't (NN/g eye tracking). | Readers look for information cues before committing to read. | Long-running eye-tracking program. | Question-style H2s (already a checklist 05 rule), an answer first, short paragraphs. |

## Trust and conversion

| # | Finding | Mechanism | Evidence | Design rule |
| --- | --- | --- | --- | --- |
| C1 | First impressions form in 17–50 ms. Sites with low visual complexity and high prototypicality (they look like what people expect for the category) are rated most appealing (Tuch et al. 2012, Google). | Complexity is processed first, then the match to a learned template. | Two studies, 119 real sites. | Keep layouts simple and familiar for a guide site. Spend novelty in one place, not on the overall structure. |
| C2 | The overall look was the factor people mentioned most when judging a site's credibility (46.1% in the Stanford Web Credibility study, Fogg et al. 2002). | People use design quality as a shortcut for trustworthiness. | 2,684 participants. Older, but widely replicated in spirit. | Polish and consistency matter for trust, and trust matters for clicks. |
| C3 | Readers ignore anything that looks like an ad: right-rail placement, banner styling, animation, or sitting near ads (NN/g, banner blindness). | Learned avoidance of advertising. | Many eye-tracking studies. | Shop buttons sit in the reading column, look like part of the guide, and never in a sidebar. No animation, no banner styling. |
| C4 | In-content affiliate links get far more clicks than sidebar or banner placements. | Same as C3, plus the link arrives at the moment of need. | Consistent direction, but the numbers come from vendor and blogger data, not controlled studies. | Shop buttons at decision points (after the Short answer, mid-guide, end), plus a contextual text link in the prose. |
| C5 | About 57% of viewing time is above the fold and 74% within the first two screens (NN/g 2018). | Attention drops off quickly with scrolling. | Large eye-tracking dataset. | The Short answer and the first shop button come within the first two screens on a phone. |
| C6 | A button that stands out from everything around it draws attention. No single button color wins (the isolation, or von Restorff, effect). | A distinctive item is noticed and remembered. | The isolation effect is well established. Button-color "tests" are anecdotal and depend on the page. | Use the accent color only for shop buttons. Links get a different, ordinary link color, and tags and ticks stay neutral. |
| C7 | 49% of people use their phone one-handed, and the bottom of the screen is the easiest reach (Hoober 2013, 1,333 observations). | Thumb reach. | Field observation. | A bottom sticky shop bar on phones, and full-width shop buttons on phones (a bigger target is faster to hit). |
| C8 | Disclosing a commission can lower trust in a reviewer, although effects on purchase intent are mixed across studies. | Disclosure triggers "persuasion knowledge". | Mostly influencer studies, not affiliate clicks. | The disclosure is required, so keep it short, plain and calm, right before the first link, with a link to How we make money. Never hide it or shout it. |

## What this means for the three directions

- **Type style doesn't decide it (R5, R6).** Size, spacing, contrast and familiarity do (R1–R4, C1).
- **Legibility of codes is the subject-specific deciding factor.** Readers copy codes off a sidewall or a
  placard, such as P225/65R17 102H or a DOT date code, where 0/O, 1/l/I, 5/S and 8/B are easy to confuse.
  Atkinson Hyperlegible was designed to make exactly those characters distinct.
- **B (Placard) fits C1 best: simple and familiar.** Its signature device is the conversion step itself:
  find your size on the placard, then shop by size. It also has the lightest fonts of the three.
- **A (Sidewall) is the least prototypical,** and its boldest element is decoration, not the action
  (C1).
- **C (Margin notes) reads beautifully.** But margin notes only help on wide screens, while most traffic
  comes from phones, and its fonts are over the budget.

**Choice:** B as the base, refined with C's reading comfort. The changes:

- Larger desktop text (R1).
- Line height 1.65 (R3).
- The accent green used only for shop buttons, and blue for ordinary links (C6).
- Shop panels without banner-like header strips (C3).
- A contextual text link in the prose (C4).
- Full-width shop buttons on phones (C7).

## Sources

- Rello, Pielot & Marcos (2016). Make It Big! The Effect of Font Size and Line Spacing on Online Readability. CHI. https://dblp.org/rec/conf/chi/RelloPM16
- Dyson & Kipping (1998), and Dyson's line-length review. https://journals.uc.edu/index.php/vl/article/view/5671
- Shaikh & Chaparro (2005). The Effects of Line Length on Reading Performance of Online News Articles. https://portfolio.erau.edu/en/publications/the-effects-of-line-length-on-reading-performance-of-online-news-/
- Piepenbrock, Mayr & Buchner (2014), Ergonomics: display polarity, pupil size and proofreading. https://informahealthcare.com/doi/abs/10.1080/00140139.2014.948496
- Mathôt & Ivanov (2019). The effect of pupil size and peripheral brightness on detection and discrimination performance. PeerJ. https://peerj.com/articles/8220
- Wallace et al. (2022). Towards Individuated Reading Experiences: Different Fonts Increase Reading Speed for Different Individuals. ACM TOCHI. https://jeffhuang.com/papers/Readability_TOCHI22.pdf
- How does serif vs sans serif typeface impact the usability of e-commerce websites? (2022). PeerJ CS. https://peerj.com/articles/cs-1139
- Richardson, serif vs. sans review chapter. https://link.springer.com/chapter/10.1007/978-3-030-90984-0_12
- Tuch et al. (2012). The role of visual complexity and prototypicality regarding first impression of websites. https://research.google/pubs/pub38315/
- Fogg et al. (2002). How Do People Evaluate a Web Site's Credibility? https://advocacy.consumerreports.org/research/how-do-people-evaluate-a-web-sites-credibility
- NN/g: Banner Blindness Revisited. https://www.nngroup.com/articles/banner-blindness-old-and-new-findings/
- NN/g: Scrolling and Attention. https://www.nngroup.com/articles/scrolling-and-attention/
- NN/g: Text Scanning Patterns. https://nngroup.com/articles/text-scanning-patterns-eyetracking/
- NN/g: F-Shaped Pattern. https://www.nngroup.com/articles/F-shaped-pattern-reading-web-content/
- Hoober (2013). How Do Users Really Hold Mobile Devices? https://uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
- Von Restorff effect overview. https://en.wikipedia.org/wiki/Von_Restorff_effect
- Atkinson Hyperlegible background. https://en.wikipedia.org/wiki/Atkinson_Hyperlegible
- Disclosure and trust: Impact of Influencer Type and Advertisement Disclosure on Perceived Trust, Credibility and Purchase Intention. https://www.researchgate.net/publication/353236739
