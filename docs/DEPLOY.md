# Putting Vijaya Stores on Railway — click by click

You do this once. It takes about 15 minutes. Railway rebuilds the app every time we push to the branch you pick in step 3.

You need: a Railway account (railway.com), and this GitHub repo (`vinithkac-yoko/erp_vijaya`).
Do **not** use the Railway command-line tool. Everything below is in the browser.

## 1. Make a project from the repo

1. Open **railway.com** and log in.
2. Click **New Project**.
3. Click **Deploy from GitHub repo**.
4. If Railway asks to connect GitHub, click **Configure GitHub App**, allow it to see `erp_vijaya`, and come back.
5. Click **erp_vijaya**. Railway makes a service and starts a first build. **It will fail or wait for settings. That is fine.** Carry on.

## 2. Add the database

1. In the project, click **+ New** (top right) → **Database** → **Add PostgreSQL**.
2. Wait until the new Postgres box turns green.

## 3. Pick the branch

1. Click the **erp_vijaya** service box → **Settings** tab → **Source**.
2. **Branch connected to production**: choose **`main`** once the first pull request is merged.
   Until then choose **`claude/great-noether-62113h`** (the branch that has the app).
3. Leave **Root Directory** empty. Railway reads `railway.json` from the repo and uses it for the build,
   the start command and the health check.

## 4. Set the variables

Click the **erp_vijaya** service → **Variables** tab → **New Variable**, and add these one by one
(use **Raw Editor** to paste them all at once if you prefer).

| Name | Value | Why |
|---|---|---|
| `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` | Links the app to the database you added. Type it exactly, with the braces. |
| `SESSION_SECRET` | 40 or more random letters and numbers | Locks the login cookies. Keep it private. Changing it signs everyone out. |
| `APP_URL` | the web address from step 5, e.g. `https://vijaya-stores-production.up.railway.app` | Used in links. Add it after step 5. |
| `SEED_OWNER_NAME` | the owner's name, e.g. `Mr. Vijay` | Shown in the app |
| `SEED_OWNER_EMAIL` | the owner's email | He logs in with this |
| `SEED_OWNER_PASSWORD` | a password of 10+ characters | **Recommended.** You choose it, so it never lands in a log |
| `SEED_STOREKEEPER_NAME` | the storekeeper's name | Shown in the app |
| `SEED_STOREKEEPER_EMAIL` | the storekeeper's email | He logs in with this |
| `SEED_STOREKEEPER_PASSWORD` | a password of 10+ characters | Same as above |

Good to know:
- The `SEED_*` variables are read **only the first time**, when the database has no users. After that, changing them does nothing.
- If you leave a password out, the app makes a strong one and prints it **once** in the deploy log
  (Deployments → the latest one → **Deploy Logs**, look for `FIRST PASSWORDS`). Copy it then.
- `DEMO_MODE` is described near the end of this page. Leave it out for the real copy.

**Email to the owner (milestone 6, optional).** The owner is always told inside the app. If you also want an email for approvals and alerts, add:

| Name | Value | Why |
|---|---|---|
| `SMTP_URL` | your mail provider's address, e.g. `smtps://user:password@smtp.example.com:465` | Turns email on. Leave it out for no email. |
| `NOTIFY_FROM` | e.g. `Vijaya Stores <stores@example.com>` | The sender shown on the email |

The address the email goes to is the **Owner notification email** the owner sets in Settings; if that is empty, it goes to the owner's login email. Only the owner is emailed (a purchase order or a count waiting for him, a rate that moved more than 5%). If sending fails nothing else is affected.

**The assistant (milestone 3).** Without a key the app still works: the buttons, the opening card and everything else run, and the chat box says the assistant is off.

| Name | Value | Why |
|---|---|---|
| `ANTHROPIC_API_KEY` | the key from console.anthropic.com | Lets the assistant answer. Keep it private. |
| `ANTHROPIC_MODEL` | optional, default `claude-sonnet-5-5` | Which model answers |
| `ANTHROPIC_EFFORT` | optional, `low`, `medium` (default) or `high` | How hard it thinks. Higher is slower and costs more. |
| `AGENT_ENABLED` | optional, `false` to switch the assistant off for everyone | The kill switch. The owner can also switch it off from the chat (a Setting). Either one turns it off. |
| `AGENT_DAILY_TOKENS` | optional, default `1000000` (doubled from 500000 on 2026-11-26, Kasi: the cap was hit) | Most one person can use in a day. After that the assistant says so; the buttons keep working. |
| `AGENT_MESSAGES_PER_MINUTE` | optional, default `20` | Most messages one person can send in a minute |
| `ANTHROPIC_REFUSAL_FALLBACK` | optional, `off` to turn off the automatic fallback when the model declines | Leave it as it is unless Anthropic's support says otherwise |

**Tamil and the microphone (milestone 12).** Translating to Tamil uses the same Anthropic key as the assistant (nothing to add; it works whenever the assistant has a key). The **microphone button** needs a Google key, because the assistant's maker does not take audio:

| Name | Value | Why |
|---|---|---|
| `GEMINI_API_KEY` | a key from aistudio.google.com ("Get API key") | Turns the microphone on for everyone. Leave it out and the button is simply not shown. Keep it private. |
| `GEMINI_MODEL` | optional, default `gemini-flash-latest` | Which Google model listens |
| `DECISIONS_NOTIFY_EMAIL` | optional, Kasi's email | With `SMTP_URL` set, an email arrives each time the owner answers a question in the Questions panel |

If the microphone shows a red message, open the service's **Deploy Logs** and look for a line starting `[voice]`: it says what Google answered (for example `403 PERMISSION_DENIED`, `400 API key not valid`, `429 RESOURCE_EXHAUSTED`). The key and the recording are never in the log.

What is said is sent to Google for the moment it takes to turn it into text, and is not kept by the app. Say so to the owner and the storekeeper before they use it. Browsers ask for the microphone the first time; on a phone the page must be opened over https (Railway's address is).

**The store's opening stock (milestone 13): loaded for you, once.** The owner's stock sheet is kept with the code as a plain list (`prisma/data/opening-stock.json`: 650 materials with unit, kind, rack, shelf and the quantity counted; no rates). On the **next deploy** the start-up step (`pnpm db:seed:if-empty`) loads it **once**, through the same tools the forms use, as the owner, with an audit row for each material, and starts the **opening count** with those quantities on its sheet. You run nothing. It takes about 15 seconds. In **Deploy Logs** look for:

```
[seed] Opening stock: loading 650 materials from STORES RACK WISE MATERIAL DETAILS … 
[seed] Opening stock: done. 650 materials added, 638 quantities on CNT-…; 612 materials with stock still need a rate.
```

- It never runs again: a marker is saved when it finishes, so a restart, a redeploy or a renamed material cannot make it repeat. (If a start is cut off half way, the next start carries on without making anything twice.)
- It does **nothing**, and says why in the log, when: it was loaded already; `OPENING_STOCK_LOAD=off` (set that variable to stop it); `DEMO_MODE=true`; stock has already moved or the opening count is approved (the opening count has to come first); or there is no owner login. A demo copy with its demo data is never touched.
- If the **opening count is already with the owner** (sent for approval), it is locked and the load starts nothing; the log says "Send it back (do not approve it)". The owner uses **Send back** on that count; every material in the list then joins it, and at the **next start** (any redeploy, or Restart in Railway) the stock is loaded onto it. **Do not approve that count first**: approving closes the opening count for good, and the stock sheet's quantities could then no longer go in as the starting stock.
- It never sends the count to the owner. The count stays open until the store has recounted and typed the rate from the last purchase invoice for every material with stock (612 of them). The count sheet shows how many still need one.
- The list also loads when you run `pnpm db:seed` on your own computer: your local copy then has the real stock.
- To make a new list from a new sheet later: save the STOCK sheet as `.xlsx`, then `pnpm stock:import SHEET.xlsx --report review.csv` (reads, saves nothing), read the review, then `pnpm stock:import SHEET.xlsx --write-data prisma/data/opening-stock.json --source "its name"`. The old `.xls` format is not read.

**Lists of materials to add (milestone 15).** When the store sends a list of materials (a description and a part number each, like the tape list), it is saved with the code as `prisma/data/materials/NAME.json` and added **once** at the next start, through the same tools the forms use, as the owner (one audit row each; nothing deleted or changed). Each file has its own marker, so a restart never adds it twice and a material renamed or put out of use later is never added back. In **Deploy Logs**: `Material list tape-part-numbers.json: done. 131 materials added.` A material already in the list is left alone; a part number already used is not given twice. If the **opening count** is still open, the new materials join it uncounted (they have no stock yet; the store counts them, zero included); if it is with the owner it takes them when he sends it back. `MATERIAL_LISTS_LOAD=off` stops it; a demo copy never gets them. To make a new list: save the sheet as `.xlsx`, then `pnpm materials:list LIST.xlsx --sheet NAME --category TAPE --unit NOS --report review.csv` (saves nothing), read the review, then add `--write-data prisma/data/materials/NAME.json --source "its name"`.

**Reports, downloads and printouts (milestone 9).** They need a browser (to draw PDFs and pictures) and a program called pandoc (for Word files).
The repo's `nixpacks.toml` makes Railway install both, so you do nothing. If a download says "Couldn't make that file", open the service's
Variables and add `CHROMIUM_PATH` with the value `chromium`, then redeploy.

| Name | Value | Why |
|---|---|---|
| `CHROMIUM_PATH` | optional, `chromium` | Only if downloads cannot find the browser by themselves |

## 5. Get the web address

1. Service → **Settings** → **Networking** → **Generate Domain**.
2. Copy the address. Put it in `APP_URL` (step 4).

## 6. Deploy and check

1. Service → **Deployments**. If a build is not running, click **Deploy** (or the three dots → **Redeploy**).
2. Wait for **Active** (green). The first build takes a few minutes.
3. Open `your-address/api/health` in the browser. You should see:
   `{"ok":true,"config":"ok","database":"ok","guards":{"expected":33,"missing":[]}}`
   (the number is how many database protections the app checked; `"missing":[]` must be empty)
4. Open `your-address`. You should land on **Log in**. Log in as the owner, then (in another browser or a
   private window) as the storekeeper.

## If something is wrong

| You see | It means | Do this |
|---|---|---|
| Deployment says **Failed** at health check | The app started but `/api/health` is not ok | Open `/api/health` or the Deploy Logs. `"config":{"missing":[…]}` names the variable to fix |
| `"database":"down"` | `DATABASE_URL` is wrong | Check it is exactly `${{Postgres.DATABASE_URL}}` and the Postgres box is green |
| The deploy log says `Refusing to start: the database is missing these guards` | The database protections are not all there | Redeploy (the start command re-applies them). If it still says so, someone changed the database by hand; tell us which guard it names |
| Log in says "email or password is not right" | Wrong details, or the seed ran with other emails | Check the `SEED_*` values you set **before the first deploy**. Once users exist, ask us to add a way to reset |
| "Too many tries" | 5 wrong logins from one place | Wait 15 minutes |

## What this does not do yet

- **No volume.** Attachments arrive in a later milestone; we will add a volume at `/data` then.
- **No custom domain.** Railway's address is fine for testing; a custom domain can be added in Settings → Networking.
- Railway will redeploy on every push to the branch. If you want to pause that, Settings → Source → **Disconnect**.

## Demo copy (milestone 10)

To show the owner a finished month of made-up stock, jobs, purchase orders and counts, make a **second** Railway service (or a second project) from the same repo and add:

| Name | Value |
|---|---|
| `DEMO_MODE` | `true` |

On its first start it fills itself with a realistic month (twelve jobs, receipts with one rejection and one rate jump, scrap, a count with differences nobody could explain). The owner can say "start the demo again" in the chat to wipe it and fill it in again. **Never set `DEMO_MODE` on the real copy**: with it off, the reset refuses to run and no demo data is ever made.

## Putting the app on a phone

The owner opens the web address in Chrome on his phone and chooses **Add to Home screen**. It then opens like an app. Nothing about the stock is kept on the phone: with no connection it says so, and nothing is lost.

**The owner's files (milestone 16).** Nothing to set up: the paperclip appears for the owner and works with the assistant's key. What to know:
- Files are kept in the database (table `uploads`) for **30 days** (`UPLOAD_RETENTION_DAYS`), then the file and what was read from it are dropped. The migration adds three tables (`uploads`, `import_drafts`, `ai_spend`) and two settings.
- **PDFs and photos cost money** (the assistant's model reads each once). The limit is **₹1,000 a month** (Settings: "Monthly limit for reading PDFs and photos"; the owner can change it by asking the assistant or in Settings) and the dollar rate it uses is Settings "Rupees per US dollar" (90). The price per million tokens is a safe round-up in the code (5 in, 25 out dollars); if the provider's price changes set `UPLOAD_PRICE_USD_IN` / `UPLOAD_PRICE_USD_OUT`. The month's spend is the sum of `ai_spend`.
- A big import (hundreds of materials) takes the seconds the forms would: 650 materials about 15 seconds. The Apply button waits for it.
- Imports can be undone for 7 days (the assistant opens the form). The log shows `[import]` lines only when something goes wrong.

**If the microphone says "Couldn't listen just now".** Open Deploy Logs and search `[voice]`. `could not reach the listener … <cause>` means the server could not get to Google (the cause, like ENOTFOUND or a timeout, follows); `the listener answered 4xx/5xx (model …): <Google's words>` is Google's own reason. The server now tries a second model (`GEMINI_FALLBACK_MODEL`, default `gemini-2.5-flash`) when the first is missing, busy, slow or failing on Google's side; a refused key (401/403) is not retried, since another model would refuse it too.

**Recounts after the opening stock (2026-12-07).** When the store sends a newer workbook, the recounts on it are kept with the code in `prisma/data/stock-updates/NAME.json` (material, what its quantity was, what it is now) and laid onto the **opening count** ONCE at the next start, after the stock and the lists, through the same tools as the forms (one audit row each), as the owner. In **Deploy Logs**: `Stock update 2026-12-recounts.json: done. 5 quantities changed on CNT-….` Rules: a quantity is changed only if it is still what the file says it was (or nothing is typed yet); one somebody typed something else on is left and listed (`left as it was: …`). If the count is **with the owner** or approved it does nothing and says so; it is not marked done, so after the owner sends the count back and the app restarts, it goes in. `STOCK_UPDATES_LOAD=off` stops it; a demo copy never gets it. The same new numbers are also in `opening-stock.json`, so a fresh copy loads them directly.

