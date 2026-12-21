# Product videos

The queue for James's LinkedIn, one a week, in this order. The weekly GTM routine (`routines/tilia-weekly-gtm.md`) drafts the caption for the first one marked **ready** that hasn't been used.

The videos are made with Remotion on the `feat/feature-videos` branch of the tilia repo (`video/`). They import the app's real components, so each needs a re-render and a check against the live app before it's marked ready: the UI, the captions, and what the end card says about plans.

| Order | Video | State | Opening problem | What it shows |
| --- | --- | --- | --- | --- |
| 1 | `CreateWithAI` | ready | "Which study should I even run?" | Describe a goal, answer a few questions, get a brief, a method and a draft study. The example is a card sort for a help centre |
| 2 | `ImportTree` | ready | "You already have a site map. Why retype it?" | Paste an indented list and the tree is built |
| 3 | `FirstClickHeatmap` | refresh | "The button's obvious" | Where people clicked first, as a heatmap |
| 4 | `CardSortClusters` | refresh | Everyone grouped things differently. Now what? | Clusters, and how often each pair went together |
| 5 | `FiveSecondResults` | refresh | What people remember from your homepage | What people recalled after five seconds, and who missed the point |
| 6 | `Screeners` | refresh | The wrong people answered | A question before the study that turns away people who don't fit |
| 7 | `Projects` | refresh | A pile of interviews and no themes | Themes across transcripts, each backed by quotes. The end card wrongly says Projects are on Pro |
| 8 | `ShareReport` | refresh | Nobody read the deck | A read-only results link that needs no account |

States: **refresh** (not checked against the current app), **ready** (re-rendered and approved by James).
