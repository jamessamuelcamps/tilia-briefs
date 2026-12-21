# Tilia briefs

At 18:00 two days before a post (an article every other week, a short post every week), an interview-style writing brief is added to that topic's page in Notion, with space under each question to write, and a comment on the page @mentions you so Notion notifies your phone and email. From there, changing the page's status in Notion gets the post sub-edited, published to the site and cut down for LinkedIn.

| Brief arrives | For | Length | Topics from |
| --- | --- | --- | --- |
| Every other Sunday 18:00 | Tuesday 16:00 article on your site, cut down for your LinkedIn | 250–350 words | Personal ideas with no Format or **Article**, plus up to 4 researched ideas each time |
| Tuesday 18:00 | Thursday 17:00 short post on your LinkedIn only | 120–200 words | Personal ideas with no Format or **Short post** |
| Only when you run it by hand | A free tool or template kit to build within two weeks | 150–300 words of answers | Personal ideas with Format **Make** |

A Make brief scopes the build: who it's for, the smallest useful version, where it lives. Your answers are the spec. Set it to Drafted when you've answered, and you'll be reminded to open Claude Code in the portfolio or templates repo and build from the page. There's no sub-edit for a Make page; set it to Posted once it's live.

Content ideas is for your personal writing only. Tilia posts are drafted separately, in the Tilia GTM database (below).

## How it works

1. A GitHub Action runs on schedule ([.github/workflows/briefs.yml](.github/workflows/briefs.yml)).
2. Before each article brief, Claude searches the web for current debates on your subjects ([config/subjects.md](config/subjects.md)) and adds up to 4 ideas to Notion, each from a different site, with a real source link.
3. Claude picks one idea with status **Idea**, your own topics first, and writes a brief: an angle to react to, then 3–5 sections of questions with word targets.
4. The brief is appended to that idea's Notion page, its status becomes **Briefed**, its **Format** is set to the kind of brief, and a comment @mentions you.
5. You write the post under **Finished post** on that page, then set the status to **Drafted**.
6. A second Action checks Notion every 30 minutes from about 07:00 to 23:00 UK time, every day ([.github/workflows/watch.yml](.github/workflows/watch.yml)). For a Drafted page, Claude sub-edits the post: one overall comment on the page and comments on individual paragraphs. It never edits your text. The status becomes **Reviewed** and a comment @mentions you.
7. You act on the comments you agree with. For a short post, schedule it on LinkedIn and set the status to **Posted**. For an article, set it to **Ready**.
8. For a Ready page, the post is committed to the portfolio repo, which deploys the site. Once it's live, a **LinkedIn cut** is added under the post in Notion with a link to the full post, the status becomes **Published** and a comment @mentions you.
9. You schedule the cut on LinkedIn and set the status to **Posted** (or **Dropped** at any point).

| Status | Set by | Meaning |
| --- | --- | --- |
| Idea | You or research | Waiting to be picked |
| Briefed | Script | Brief sent; write the post |
| Drafted | You | Ask for a sub-edit |
| Reviewed | Script | Comments are on the page |
| Ready | You | Articles only: publish to the site |
| Published | Script | Live on the site, LinkedIn cut written |
| Posted | You | Scheduled on LinkedIn; done |

Expect up to 30 minutes between changing a status and something happening, often more: GitHub runs scheduled jobs late, and sometimes hours late, when it's busy. Overnight the watcher doesn't run. To skip the wait, go to Actions → Watch Notion → Run workflow, or run `gh workflow run watch.yml`. If a step fails, a comment on the page says why and the status goes back to the one before, so setting it again retries. If a whole run crashes (Notion down, a column renamed), a comment on the **Tilia Briefs** page says so, once every 12 hours at most.

Notifications are Notion comments that @mention you. Check that Notion's mobile app has push notifications on and that **Settings → Notifications → Email** includes mentions.

The LinkedIn cut is a teaser of 150 to 200 words made only by removing text from your post. The script checks every word against the post and saves your original characters, so a cut with rewritten text is rejected. The site description and tags (three at most) are the only words Claude writes; edit them in the portfolio repo if you want to.

Claude runs through Claude Code with your Pro subscription, not the API. Usage is shared with your normal Claude usage; a brief is a couple of prompts, a sub-edit or a publish is one each.

## Tilia GTM

Tilia go-to-market work is drafted by Claude, not briefed, and nothing goes out without you. It lives in the **Tilia GTM** database in Notion, under Tilia Briefs.

- **Every Monday at 07:00 UK** a Claude routine ([routines/tilia-weekly-gtm.md](routines/tilia-weekly-gtm.md)) adds, each at **Needs approval**:
  - a caption for the next product video, for your own LinkedIn (the queue is [config/videos.md](config/videos.md))
  - about 10 emails to charities and the agencies that build their websites, each about one thing on their site
  - one follow-up for each email sent a week or more ago
  - a weekly digest that @mentions you
- **Charities come from the public register.** `node scripts/charities.mjs` prints a random shortlist: incorporated, £1m to £10m income, with a website. Unincorporated ones are left out because UK cold email rules treat them like individuals.
- **Paused:** the monthly search page and template ([routines/tilia-monthly-seo.md](routines/tilia-monthly-seo.md)), switched off in December 2026 until outreach shows which message works.
- **What you do:**
  - **Video captions:** post them yourself on your own LinkedIn with the video attached, repost from the Tilia page, then set the row to **Done**. Approving one doesn't queue it.
  - **Posts for the Tilia page:** the routine no longer drafts these, but the route still works. Set a LinkedIn post with Channel **Tilia LinkedIn** to **Approved**, and the watcher adds it to the end of the page's Buffer queue and sets it to **Scheduled**.
  - **Images on LinkedIn posts:** each draft has an **Image** section with a card spec (`card: headline`, `compare`, `mistake`, `template`, `stat` or `none`, then one `key: value` line per field; headline and template cards can show a zoomed-in screen from tilia's demo reports or tilialabs.io, and compare cards a picture of each method from its tilialabs.io page). Within 30 minutes the watcher renders it as a 1080 × 1350 card from the [Figma templates](https://www.figma.com/design/rMEzm7xJUzwNH8hRt4C7D0/Tilia-Social-Templates) and adds it under the spec. To change it, edit the lines and delete the image; to use your own, add an image below it (the last image under **Image** is the one posted). If a card can't be made, a note under **Image** says why. On approval the image is committed to [media/](media/) so Buffer has a link that doesn't expire.
  - **Outreach:** send each email yourself, then set it to **Sent**. When they reply, set it to **Done** and say what happened in **Feedback**. If they say no, or you'd rather not send it, set it to **Rejected**; they won't be contacted again.
  - **Feedback:** to steer next week, write in **Feedback** or comment on the row; the routine reads both.
  - **Leads:** if you spot an organisation yourself, add a row with Type **Outreach** and its website in **Target URL**. Monday's run drafts the email.
- **Routines run on your Claude plan** and are listed at claude.ai/code/routines. Edit the prompt files here to change what they do.
- **Cards** live in [cards/](cards/): the photo, fonts and example text from Figma, and the HTML in [scripts/lib/card.mjs](scripts/lib/card.mjs). `npm run cards` renders the examples to `cards/out/` to compare with Figma, and `npm run cards -- <pageId>` renders the card a page asks for. It needs Chrome or Edge (or `CHROME_PATH`); GitHub's runners have Chrome already.

| GTM status | Set by | Meaning |
| --- | --- | --- |
| Needs approval | Claude | Drafted; waiting for you |
| Approved | You | LinkedIn posts: queue in Buffer |
| Scheduled | Watcher | In the Buffer queue |
| Sent | You | You sent the email; a follow-up is drafted after a week |
| Done | You | They replied, or the video is posted |
| Rejected | You | Not doing it, or they said no (say why in Feedback) |

## Adding ideas

Add a row to the **Content ideas** database in Notion: a name, **Owner** Personal and **Status** Idea. Notes are optional but help the brief. Leave **Format** empty if the topic could be an article or a short post, set it to pin one, or set **Make** for something to build.

## Setup (one-off)

1. **Your Notion user ID.** This is who the notification comments @mention. Get it from `GET https://api.notion.com/v1/users` with the integration token (step 2), or ask Claude to look it up through the Notion connector.
2. **Notion.** Go to notion.so/profile/integrations → New integration (internal) and copy the secret. Under **Capabilities**, tick **Read comments** and **Insert comments**, so the sub-editor can comment and alerts aren't repeated. Create a page (for example "Tilia content"), open its ••• menu → **Connections** and add the integration. Copy the page ID: the 32 characters at the end of the page URL.
3. **Create the database.** Copy `.env.example` to `.env`, fill in `NOTION_TOKEN` and `NOTION_PARENT_PAGE_ID`, then run `npm run setup:notion`. It creates the database, imports the GTM tracker topics, and prints `NOTION_DATABASE_ID`. Add that to `.env`.
4. **Claude token.** Run `claude setup-token` and copy the token it prints (valid for a year).
5. **Buffer (for Tilia posts).** Sign up at buffer.com (the free plan is enough) and connect the Tilia LinkedIn page. Create an API key at publish.buffer.com/settings/api, put it in `.env` as `BUFFER_API_KEY`, run `npm run buffer:channels` and copy the Tilia page's id into `BUFFER_CHANNEL_ID`. Also copy the Tilia GTM database id (the 32 characters in its URL) into `NOTION_GTM_DATABASE_ID`. Without these, approved posts stay at Approved for you to schedule by hand.
6. **Portfolio token.** Go to github.com/settings/personal-access-tokens → Generate new token (fine-grained). Give it access to the `portfolio` repository only, with **Contents: Read and write**. This is what publishes posts to the site.
7. **GitHub secrets.**
   ```sh
   gh secret set CLAUDE_CODE_OAUTH_TOKEN
   gh secret set NOTION_TOKEN
   gh secret set NOTION_DATABASE_ID
   gh secret set NOTION_USER_ID
   gh secret set PORTFOLIO_TOKEN
   gh secret set NOTION_GTM_DATABASE_ID
   gh secret set BUFFER_API_KEY
   gh secret set BUFFER_CHANNEL_ID
   ```
8. **Test.** Actions → Weekly briefs → Run workflow, with dry run ticked: the brief appears in the log. Run it again unticked to send a real one.

The repo is public, so Action logs are too. GitHub also pauses scheduled workflows in a public repo after 60 days without a commit; it emails first, and one click turns them back on.

## Running locally

```sh
npm run dry:personal   # print a brief, change nothing
npm run dry:short      # print a short-post brief
npm run dry:make       # print a Make brief
npm run dry:watch      # print the sub-edit or publish for any Drafted or Ready page, change nothing
npm run watch          # do it for real
npm test
```

To try a step on one page whatever its status, pass the page ID: `npm run dry:watch -- --review <pageId>` or `--publish <pageId>`.

Local runs use your normal `claude` login.

## Tuning

- [config/voice-guide.md](config/voice-guide.md): how posts should sound.
- [config/subjects.md](config/subjects.md): what you write about, and how often research comes up.
- [config/videos.md](config/videos.md): the product video queue, and which ones are ready.
- [config/tilia.md](config/tilia.md): what briefs know about Tilia. Update it when you ship.
- [config/sources.md](config/sources.md): where research looks first.
- [config/channels.json](config/channels.json): days, times and word ranges, plus the LinkedIn cut length and site repo for personal posts. If you change a brief day, update the cron days in both workflows too.
- [prompts/](prompts/): the brief, research, sub-edit and LinkedIn cut prompts.
