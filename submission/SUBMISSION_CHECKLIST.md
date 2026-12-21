# First Day Fund · Submission checklist

**Stage 7 — AWAITING USER ACTION** · Rechecked 21 December 2026 UTC

See the [final field map and approval gate](FINAL_SUBMISSION_CHECKLIST.md) and [audit evidence](FINAL_AUDIT_REPORT.md). No official submission was made during this audit. The [public repository](https://github.com/EBookDigital/FirstDayFund) and [working demo](https://ebookdigital.github.io/FirstDayFund/) are accessible without sign-in. [Download the prepared materials](https://github.com/EBookDigital/FirstDayFund/tree/main/submission) from the submission directory. The app still serves the Stage 6 assets.

## Inventory

Paths below are relative to `submission/`. Each file link points to the public source. Publication on Kaggle and YouTube is separate.

| Artifact | Verification | Remaining action |
|---|---|---|
| [First_Day_Fund.ipynb](First_Day_Fund.ipynb) | Executed twice on local CPU. 22/22 code cells, six figures, one run with no Node or network. [Download notebook](https://raw.githubusercontent.com/EBookDigital/FirstDayFund/main/submission/First_Day_Fund.ipynb) | Owner must publish and verify on Kaggle. |
| [KAGGLE_WRITEUP.md](KAGGLE_WRITEUP.md) | Prepared, 1,391 whitespace-delimited words including Markdown. Checked against the notebook, README, app and [Stage 6 audit](../STAGE6_OPTIMIZATION_REPORT.md). | Add the real public Kaggle Notebook link once available. Check the editor count. Keep the entry unsubmitted. |
| [media/cover.png](media/cover.png) | Reviewed 1920 × 1080 original AI-assisted illustration and title. | Use as gallery cover. Check editor crop. |
| [media/dashboard.png](media/dashboard.png) | Public February replay, USD 1,270 opening balance. | Gallery 1 |
| [media/mobile_inputs.png](media/mobile_inputs.png) | Emulated mobile editor, 66 entered, 56 forecast. | Gallery 2 |
| [media/contribution_receipt.png](media/contribution_receipt.png) | USD 30 simulated gift, USD 27.30 illustrative net, USD 1,258 left. | Gallery 3 |
| [media/historical_evidence.png](media/historical_evidence.png) | Two live views shown side by side, original outcome and held-out results. | Gallery 4 |
| [DEMO_SCRIPT.md](DEMO_SCRIPT.md) | 318 spoken words, timestamps, actions and credits. | Retain as the transcript. |
| [First_Day_Fund_Demo.mp4](First_Day_Fund_Demo.mp4) | 02:53, 1920 × 1080, 4,325 H.264 frames, English AAC audio and burned-in captions. Full FFmpeg decode and Chromium playback at six positions passed. [Download MP4](https://raw.githubusercontent.com/EBookDigital/FirstDayFund/main/submission/First_Day_Fund_Demo.mp4) | Owner must publish and verify on YouTube. |

## Two owner publication steps

1. In [Kaggle Code](https://www.kaggle.com/code), create a notebook. Use **File → Import Notebook → Upload** with the downloaded `.ipynb`. Use CPU, Internet off, no dataset attachment. The notebook includes public aggregates and frozen assets. Choose **Save Version → Save & Run All**. Inspect all six charts and the integrity outputs. Set the saved notebook to **Public** under **Share**. Check access signed out and copy its URL.
2. In [YouTube Studio](https://studio.youtube.com/), choose **Create → Upload videos** and select the downloaded MP4. Use the project title and include the live demo URL, simulation disclosure and media credits from the script. Answer the audience and synthetic-content questions accurately. Set **Public**, wait for 1080p processing, then check playback and audio signed out. Copy the watch URL.

Return both verified URLs for the final link check. No authorized Kaggle publishing session was available. YouTube upload was reserved for the owner. Neither public platform URL is known.

## Rules rechecked against Kaggle

The [host](https://www.kaggle.com/competitions/petfinder-ai-fur-good/discussion/765979) confirmed automatic consideration for category awards. [Kaggle staff](https://www.kaggle.com/competitions/petfinder-ai-fur-good/discussion/768803) permits AI assistance subject to rights and requires winners to document its use. Keep one entry.

- [Timeline](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/timeline) sets **28 February 2027, 23:59 UTC (1 March 2027, 07:59 MYT)** as the submission deadline. Keep links accessible through judging. Kaggle metadata also lists a notebook publishing cutoff on 21 February 2027 at 23:59:59 UTC (22 February at 07:59:59 MYT). Its application to hackathon notebooks is unconfirmed. Publish the notebook before then as a precaution.
- [Requirements](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/submission-requirements) and [Writeups](https://www.kaggle.com/competitions/petfinder-ai-fur-good/writeups) call for one submitted Writeup per team, up to 1,500 words. Drafts do not qualify. Use title, tagline as subtitle and analysis. Include the public reproducible Kaggle Notebook in Project Files, public GitHub source and an accessible digital fundraising demo with fresh inputs. Attached private notebooks or data become public after close.
- Media Gallery needs a cover, screenshots and a YouTube walkthrough of at most three minutes. [Evaluation](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/evaluation) uses video to screen the Top 100. Modeling and impact each carry 30%, functionality 20%, cost and presentation 10% each. [Main Track and Budget Deployment](https://www.kaggle.com/competitions/petfinder-ai-fur-good/overview/tracks-and-awards) can both be won. Budget rewards near-zero hosting and inference costs while maintaining quality.
- [Rules](https://www.kaggle.com/competitions/petfinder-ai-fur-good/rules) require accessible, reasonably priced tools and appropriate rights. No specific cover size, acceptance of unlisted videos or dedicated AI disclosure format was confirmed publicly. Check the signed-in editor before use. Disclose Codex assistance with implementation, analysis, writing and testing, the generated cover and synthetic Kokoro narration. No music. See [credits](DEMO_SCRIPT.md#production-notes) and [licenses](../LICENSE).

## Evidence checks

- Stage 6 app and model unchanged. 18/18 tests and seven scenarios passed again. The weekly CSV and canonical export reproduced the [frozen hashes](../PROJECT_STATE.md). Optional JavaScript comparison matched 112 forecast rows within 7.11 × 10⁻¹⁴ with exact cents. No restricted competition files, credentials or personal records are needed.
- Both count models lost to B1. Offsetting errors improved the combined estimate before commitments. USD 682.11 gap MAE versus USD 782.29 and USD 778.33 uses the same 55 weeks as all sensitivity cases. Under-asking occurred 29 times. All eight zero-need weeks triggered appeals.
- Five assets total 65,764 bytes. Six requests including the redirect total 66,070 bytes. GitHub Pages demo hosting and inference are conditionally estimated at USD 0 per 1,000 monthly users. USD 100 gross and USD 89 net are hypothetical. Actual donations are USD 0.
- Human and shelter validation are **PENDING**. The [voluntary protocol](../USER_VALIDATION.md) remains available. No partnership, conversion or Malaysian performance has been established.
