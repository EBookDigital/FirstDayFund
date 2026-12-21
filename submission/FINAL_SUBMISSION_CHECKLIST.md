# First Day Fund · Owner submission checklist

**AWAITING USER ACTION · 21 December 2026 UTC**

**No submission made. No confirmation ID.** The [technical audit](FINAL_AUDIT_REPORT.md) passed locally and on the public demo. The Kaggle Notebook, YouTube publication and owner checks below are outstanding. The public [Writeups page](https://www.kaggle.com/competitions/petfinder-ai-fur-good/writeups) showed **New Writeup** and a join prompt. No authorized editor session was available. No draft was opened.

## 1 · Check timing and ownership first

| Gate | UTC | Malaysia time (UTC+8) | What to do |
|---|---|---|---|
| Possible notebook cutoff | 21 Feb 2027 23:59:59 | **22 Feb 2027 07:59:59** | Publish and verify earlier. Applicability to this hackathon remains unconfirmed. |
| Official final submission | 28 Feb 2027 23:59 | **1 Mar 2027 07:59** | Finish well before this minute. Drafts are excluded. |

The [timeline](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/timeline) and [staff clarification](https://www.kaggle.com/competitions/petfinder-ai-fur-good/discussion/768581) give the final minute. Kaggle's public competition metadata for ID 179593 gives `deadline` at 23:59:59 UTC (07:59:59 MYT) and the earlier `kernelsPublishingDisabledDeadline`. Neither the timeline, [rules](https://www.kaggle.com/competitions/petfinder-ai-fur-good/rules) nor [hackathon guide](https://www.kaggle.com/docs/competitions#hackathon-competitions) establishes an earlier hackathon submission deadline. No separate entry or merger date was published. Recheck the live timeline and signed-in notices before acting.

Owner-only checks under Rules B1–7 and C1, C4–6, C14 remain unverified. Never send identity documents or credentials in chat.

- [ ] Confirm age of at least 18 and local majority, subject to sponsor and guardian exceptions. [Minor participation guidance](https://www.kaggle.com/competitions/petfinder-ai-fur-good/discussion/766423) excludes under-13s. Check local eligibility, employer consent if applicable and prize restrictions on competition personnel. Excluded residences include Crimea, DNR/LNR, Cuba, Iran and North Korea. US sanctions and export restrictions apply.
- [ ] Each person registers separately, uses one account, joins the [hackathon](https://www.kaggle.com/competitions/petfinder-ai-fur-good), accepts the rules and completes Kaggle identity verification. Confirm invitations in Kaggle. One team per person, up to five members and one submission per team. Confirm the team leader and existing entry status.
- [ ] For a merger, check the combined size and submission limits. Complete it before the earlier of any merger deadline and competition close. Prior entries are withdrawn by merger. Recheck submission status afterward. Do not privately share competition code or data with other teams.
- [ ] Confirm rights to all materials. [External data](https://www.kaggle.com/competitions/petfinder-ai-fur-good/data) must be accessible and free or satisfy the reasonableness rule. Only public-domain Austin aggregates are included. Do not query live PetFinder.my or attach restricted records. Preserve MIT code/model and CC BY 4.0 documentation, commercial and nonprofit reuse rights, third-party notices and reproduction steps.
- [ ] [AI-assisted development is permitted](https://www.kaggle.com/competitions/petfinder-ai-fur-good/discussion/768803) subject to tool rights. Retain the Writeup and video credits and document assistance if selected. No mandatory disclosure template was found. Respond to a winning notice within one week and return required prize documents within two weeks of notification.

## 2 · Publish and verify the missing links

**Kaggle Notebook URL — PENDING**

1. Check your Kaggle notebooks first. If an existing public version corresponds to this work, verify it before creating another. Otherwise [download the executed file](https://raw.githubusercontent.com/EBookDigital/FirstDayFund/main/submission/First_Day_Fund.ipynb) and use [Code](https://www.kaggle.com/code) → New Notebook → File → Import Notebook → Upload. Use CPU, Internet off, no attached dataset and no secrets.
2. Save Version → Save & Run All. Inspect the saved run for 22 successful code cells, six figures, both [frozen hashes](FINAL_AUDIT_REPORT.md#reproducibility), original errors and the edited USD 1,288 → 1,258 example. Node is optional. If library versions affect retraining, retain the embedded canonical export and report the difference. Never tune against test results.
3. Set the notebook to Public in Share. Check the saved version signed out for plots, accessible inputs and errors. Copy the canonical notebook URL. Local and GitHub outputs alone do not satisfy this requirement.

**YouTube watch URL — PENDING**

1. Check [YouTube Studio](https://studio.youtube.com/) for an existing upload. Otherwise download the [verified MP4](https://raw.githubusercontent.com/EBookDigital/FirstDayFund/main/submission/First_Day_Fund_Demo.mp4). Choose Create → Upload videos. Use the project title below. Answer audience, rights and synthetic-content prompts accurately. Add the verified notebook link to this description once available.

> First Day Fund forecasts a shelter’s weekly arrivals and turns estimated care costs into a capped appeal. Historical Austin data and fictional budgets. All gifts are simulated. No money moves. Both species models lost to the four-week mean on count error. Pooling partly offsets these misses.
>
> Demo https://ebookdigital.github.io/FirstDayFund/
>
> Source https://github.com/EBookDigital/FirstDayFund
>
> Codex assisted with code, analysis, testing and writing. OpenAI generated the cover. Narration uses Kokoro-82M af_heart. Original application footage and charts. City of Austin public-domain aggregates. No music.

2. Select **Public**. Acceptance of unlisted videos was not confirmed. Wait for 1080p processing. Check signed-out playback, audio, burned-in captions, the 02:53 duration, the edited appeal and description links. Copy the watch URL.
3. Return both URLs for independent verification and insertion in the Writeup and records. Keep the earlier [Stage 7 gate](SUBMISSION_CHECKLIST.md) open until both pass.

## 3 · Map the single entry

[Audited package](https://github.com/EBookDigital/FirstDayFund/tree/c7b84b0952b824b974c60b3cb74bb3e252343fdd/submission) · [Current main SHA](https://api.github.com/repos/EBookDigital/FirstDayFund/commits/main). All paths below are under `submission/`.

Use [Writeups](https://www.kaggle.com/competitions/petfinder-ai-fur-good/writeups). Check the team’s existing work first. Resume its draft if present. Choose **New Writeup** only if no entry exists. Stop if already submitted and verify that record. Follow the [official requirements](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/submission-requirements) and any signed-in field constraints.

| Destination | Exact content or file |
|---|---|
| Title | First Day Fund: Forecasting Shelter Needs, Funding Their First Day |
| Subtitle | One shelter. One week. One transparent ask. |
| Analysis | [KAGGLE_WRITEUP.md](KAGGLE_WRITEUP.md) · 1,391 words including Markdown. Put the heading and tagline in their own fields. Add the verified Kaggle link and recheck the 1,500-word maximum. |
| Project Files | Attach the verified public Kaggle version of [First_Day_Fund.ipynb](First_Day_Fund.ipynb). Attached private notebooks and datasets become public after the deadline. |
| Public project link | https://ebookdigital.github.io/FirstDayFund/ |
| Public source | https://github.com/EBookDigital/FirstDayFund |
| Cover | [media/cover.png](media/cover.png) · 1920 × 1080 |
| Media Gallery 1 | [media/dashboard.png](media/dashboard.png) · February forecast and cap |
| Media Gallery 2 | [media/mobile_inputs.png](media/mobile_inputs.png) · editable history |
| Media Gallery 3 | [media/contribution_receipt.png](media/contribution_receipt.png) · simulated receipt and fees |
| Media Gallery 4 | [media/historical_evidence.png](media/historical_evidence.png) · two actual application views |
| Gallery video | Verified public YouTube URL for [First_Day_Fund_Demo.mp4](First_Day_Fund_Demo.mp4), maximum three minutes. [Transcript and credits](DEMO_SCRIPT.md) for reference. |

**Target Main Track.** Select it if the form offers a track control. [Awards](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/tracks-and-awards) permit a Main Track prize plus a category award. The [host](https://www.kaggle.com/competitions/petfinder-ai-fur-good/discussion/765979) confirms automatic consideration, including Budget Deployment. Do not create a second entry. Near-zero costs must preserve overall quality.

- [ ] Preview title, table formatting, cover crop, screenshots, links, public notebook and video. No official pixel or screenshot-count constraint was confirmed publicly. Preserve the simulation label, cost per 1,000 users, limitations and AI attribution. Staff permits labeled mock payments. The [evaluation](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/evaluation) uses video for Top 100 screening.
- [ ] Optional evidence remains **PENDING**. Use the [anonymous protocol](../USER_VALIDATION.md) with 5–10 consenting adults. Test gap comprehension, edit, preview, confirmation and recognition that no money moved. Record unaided completion, time, help and willingness separately. Seek one independent shelter review of costs, errors and authorization. Publish only permitted aggregates. This tests understanding and local relevance without claiming donor conversion.
- [ ] Save the draft and recheck links signed out. Keep them online throughout judging. When both platform URLs, account eligibility, final fields and required tests are verified, mark **READY FOR FINAL SUBMISSION**.
- [ ] **Stop before Submit without explicit owner approval.** Only after approval, submit the single team Writeup once. Verify its submitted record, URL, timestamp and attachments before marking **SUBMITTED — VERIFIED**. A saved draft or successful upload is insufficient.
