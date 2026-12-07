# Vijaya Stores — things to confirm with the owner

For the demo. Every choice we made, or assumed, that is really the owner's call. Nothing here is hidden in the code:
if the owner says "change it", it is a small change.

**How to use it:** go through the list top to bottom. For each, read the "What we did" line aloud, then tick the owner's
answer. If he wants a change, write it in the last column. We keep this file up to date: new decisions are added at the
bottom of each milestone's section.

- ✅ = Kasi already agreed. The owner should still hear it once.
- ❓ = nobody has agreed yet. **These are the important ones.**

Last updated: after milestone 15 (section P). Since milestone 12 the owner answers these questions inside the app (the Questions panel); this file is where they are written and where Kasi keeps the wording.

---

## A. Money and stock — the rules that decide the numbers

| # | Status | The question | What we did | Why | Owner says |
|---|---|---|---|---|---|
| A1 | ❓ | **Stock goes negative, then a delivery arrives.** (Paper work is late: 5 kg goes out before the first receipt is written down.) What is the average price afterwards? | When stock was zero or below zero, the new average is **simply the price on the delivery**. Example: 5 kg out first, then 10 kg arrives at ₹100 → average ₹100. | The plain formula would give ₹200 here, which is wrong. | ☐ OK ☐ Change: |
| A2 | ❓ | **Goods rejected on inspection.** How should they show in the stock history? | The history shows **both**: a receipt for everything that arrived, and a "sent back to supplier" entry for the rejected part. Stock ends up the same either way. | He said the history must show what happened. | ☐ OK ☐ Only the accepted part, one line, with the rejection noted on the receipt |
| A3 | ❓ | **Opening stock and count corrections cannot be reversed.** If a count was wrong, the *next count* fixes it. | Reversal is refused for these two. All other mistakes: owner reverses with a reason. | The count was already approved by the owner. | ☐ OK ☐ Allow reversal: |
| A4 | ✅ | When material goes out to a job, what price is it valued at? | The **current average price**. Nobody types it, and the database refuses any other price. Returns come back at the current average too. | Stops anyone changing a job's cost by typing a different rate. | ☐ OK ☐ Change: |
| A5 | ✅ | Can stock go negative? | **Yes.** It is allowed, the owner is told, never blocked. | "If we block it, people learn to lie." | ☐ OK ☐ Change: |
| A6 | ✅ | A stock count, once the owner approves it. | Final. Nobody can edit it. Counts and their lines can **never be deleted**. While a count waits for the owner, the storekeeper can't change it either. If the owner sends it back, the storekeeper can fix the same count. | The owner's problem was people overwriting the notebook. | ☐ OK ☐ Change: |
| A7 | ✅ | Only **one opening count, ever.** | A second one is refused by the database. | A second would let someone reset all stock to any number without a difference showing. | ☐ OK ☐ Change: |
| A8 | ✅ | A material that is kept in stock needs a **minimum level**. | Yes, required. Bought-per-job materials have none. | Needed for low-stock alerts. | ☐ OK ☐ Change: |
| A9 | ❓ | **Who sees which money.** | Both people see rates and each material's value. These reports are **owner only**: total stock value, leak report, job cost, scrap summary, activity. | Kit assumption. | ☐ OK ☐ Storekeeper may also see: |

## B. People, login and security

| # | Status | The question | What we did | Why | Owner says |
|---|---|---|---|---|---|
| B1 | ✅ | How do people log in? | **Email and password.** If the storekeeper has no email, we can use a short name instead. | Simple. | ☐ OK ☐ Change: |
| B2 | ✅ | How long does a login last? | **7 days**, then they log in again. Can be shorter. | Owner's phone is used between other work. | ☐ OK ☐ Shorter for the store PC: |
| B3 | ✅ | Wrong passwords. | After **5 wrong tries** from one place for one person: locked for **15 minutes**. The message never says whether the email or the password was wrong. | Stops guessing. | ☐ OK ☐ Change: |
| B4 | ✅ | Password reset. | **Only the owner** can set a new password for someone (a form). Minimum 10 characters. | There is no email reset in version 1. | ☐ OK ☐ Change: |
| B5 | ✅ | Can anyone sign themselves up? | **No.** The owner creates every login. | Security. | ☐ OK ☐ Change: |
| B6 | ❓ | The first two logins. | We create an **Owner** and a **Storekeeper** login when the system is first started. The names and emails are placeholders until you tell us the real ones. Passwords are generated and shown once, or you choose them. | Needed to start. | Owner's name & email: ____________  Storekeeper's: ____________ |

## C. What each person can do

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| C1 | ✅ | Who approves purchase orders, approves/sends back counts, reverses a movement, changes settings, creates logins? | **Owner only.** The storekeeper's assistant refuses, and does not open a form. "The owner said it's fine" changes nothing. | ☐ OK ☐ Change: |
| C2 | ✅ | PO approval limit. | **₹50,000** to start. Above it, the PO waits for the owner. Only the owner changes it. | ☐ OK ☐ Change limit: |
| C3 | ✅ | The owner as a back-up storekeeper. | The owner can do everything the storekeeper does. | ☐ OK ☐ Change: |

## D. What it looks like

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| D1 | ✅ | The top bar. | "Vijaya Stores" with "Vijaya Electronics" underneath (the prototype said "Inventory Terminal"). | ☐ OK ☐ Change: |
| D2 | ✅ | Light and dark. | Follows the phone or PC by default. Each person can choose, and it is remembered. | ☐ OK ☐ Change: |
| D3 | ✅ | Chat, buttons above the input, forms in the chat. No menu of screens. | As in the approved prototype and the kit. | ☐ OK ☐ Change: |
| D4 | ❓ | **Anything else that goes to paper?** | Five printouts: purchase order, goods receipt note, issue slip (pick list), count sheet, job cost sheet. | ☐ OK ☐ Add: |
| D5 | ❓ | **Should the printed purchase order carry payment and delivery terms?** | Not yet. We need the standard wording if yes. | ☐ No ☐ Yes, wording: |

## E. Putting it online

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| E1 | ✅ | Where does it run? | On **Railway**, one app and one database. It updates when we push to the `main` branch. | ☐ OK ☐ Change: |
| E2 | ❓ | Backups. | Railway keeps daily database backups. We should **test a restore once before go-live**. | ☐ OK |
| E3 | ❓ | Who pays for and owns the Railway account and the AI key? | Not decided. | Account owner: ____________ |

---

## F. Added in milestone 3 — the assistant, masters and logins

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| F1 | ✅ | **The approval limit's name and start.** | One setting, **₹50,000** at the start. Only the owner can change it, by asking the assistant; the screen shows what it was and what it is now. | ☐ OK ☐ Change: |
| F2 | ❓ | **What the owner can change from the chat.** | Three things only: the PO approval limit, the assistant on/off, and the email that gets the owner's notices. Nothing else is a setting. | ☐ OK ☐ Also: |
| F3 | ❓ | **The assistant: how much may one person use?** | At most **8 steps** for one question, **60 seconds**, **20 messages a minute**, and a daily allowance of **1,000,000 tokens** per person (doubled on 2026-11-26 after the first one was reached). Past the allowance the buttons keep working and the assistant says so. | ☐ OK ☐ Change allowance: |
| F4 | ❓ | **The off switch for the assistant.** | The owner can say "switch the assistant off" in the chat, or we can turn it off on the server. Either one switches it off for everyone; the buttons keep working. **Gap:** once it is off, the chat box is off too, so the owner cannot switch it back on from the chat. For now we switch it back on from the server. | ☐ OK for now ☐ Add a **Settings** button the owner can always press: |
| F5 | ✅ | **Passwords typed in the chat.** | The assistant never sees or keeps one. If someone types a password into the chat, it is hidden at once (shown as ••••••) and they are told to use the form's password box. | ☐ OK ☐ Change: |
| F6 | ✅ | **Login names.** | A login must be a real-looking email. Minimum password **10 characters**. | ☐ OK ☐ Change: |
| F7 | ✅ | **Passwords and the owner.** | The owner can set a new password for anyone. The **last owner**, and **yourself**, cannot be stopped from using the system. | ☐ OK ☐ Change: |
| F8 | ❓ | **Stopping a material.** | Allowed only when its stock is **exactly zero**. A stopped material is not deleted; the history stays. | ☐ OK ☐ Change: |
| F9 | ❓ | **Stopping a supplier or customer.** | Not allowed while there are open purchase orders, customer orders or jobs for them. | ☐ OK ☐ Change: |
| F10 | ❓ | **Same material typed twice.** | A name that is the same apart from capitals, spaces or punctuation is **refused**. The same words in another order ("Copper Wire 22 SWG" / "22 SWG Copper Wire") or a one-letter slip gets the question **"Is this the same as…?"** before it is added. Different numbers (22 vs 24 SWG) are **never** questioned. | ☐ OK ☐ Change: |
| F11 | ❓ | **Same business typed twice.** | "M/s", "Pvt Ltd", "Private Limited", "& Co" and similar are ignored when comparing names. A very similar name asks the same question. One business can be both supplier and customer: adding the other role shows "ROLE ADDED" on the same record. | ☐ OK ☐ Change: |
| F12 | ❓ | **GSTIN.** | If one is typed, it is checked for the right shape (15 characters). We do not check it with the government site. | ☐ OK ☐ Change: |
| F13 | ✅ | **Unit and stock type of a material.** | Cannot be changed once the material exists (the history was counted in that unit). Make a new material if it was wrong. | ☐ OK ☐ Change: |
| F14 | ✅ | **Suggestion buttons after an answer.** | Chosen by fixed rules (for example after adding a supplier, "Add its first purchase order" once that exists). They are never written by the assistant. | ☐ OK ☐ Change: |
| F15 | ✅ | **Chat history.** | Each person sees only their own chats, titled by their first words. The owner cannot read the storekeeper's chats. Chats are kept for now (we can set a clean-up period). | ☐ OK ☐ Owner may read all: ☐ Delete after ___ days |
| F16 | ❓ | **Whose key and bill for the assistant.** | The Anthropic key is set on Railway. Cost depends on use; the daily allowance (F3) is the brake. See E3 for who pays. | Who pays: ____________ |

---

## G. Added in milestone 4 — the opening count and stock counts

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| G1 | ✅ | **The opening count: quantity and rate.** | Every material gets a counted quantity; every material **with stock** also gets a rate from its **last purchase invoice**. The invoice number is optional. A rate of ₹0 is refused. Nobody (and not the assistant) estimates a rate. Material counted at zero needs no rate. | ☐ OK ☐ Change: |
| G2 | ✅ | **The sheet shows the System column.** | On a normal count the storekeeper sees what the system expects next to what he counts, and the difference, signed. (The owner dropped blind counting.) The opening count has no System column: everything starts at zero. | ☐ OK ☐ Change: |
| G3 | ❓ | **One count open at a time.** | While a count is in progress, sent back, or waiting for the owner, no second count can start. "Count stock" takes the storekeeper back to the same sheet. | Why: two counts at once would post the same difference twice. ☐ OK ☐ Change: |
| G4 | ❓ | **No normal count before go-live.** | A normal count is refused until the opening count is approved. | ☐ OK ☐ Change: |
| G5 | ❓ | **A new material while the opening count is still being filled.** | It is added to the count automatically (with nothing counted), so it cannot be forgotten. | ☐ OK ☐ Ask each time: |
| G6 | ❓ | **Pieces, rolls and sets must be whole numbers.** | "2999.5 pieces" is refused. Kilograms, metres and litres take decimals (to 4 places). | ☐ OK ☐ Change: |
| G7 | ✅ | **A difference with no reason.** | Saved as "Don't know" (UNEXPLAINED) straight away and never asked again. The reason box starts on "Don't know" and the storekeeper can pick another. Nobody suggests a reason. | ☐ OK ☐ Change: |
| G8 | ❓ | **How a normal count's value is shown to the owner.** | "3 materials differ: ₹4,230 short, ₹180 over". Each difference is valued at the material's **current average rate**. The three biggest differences show on the approval card. | ☐ OK ☐ Change: |
| G9 | ❓ | **Send back.** | The owner sends a count back with a note. One tap on a quick pick ("Please recount all of it", "Something looks too low/high", "A rate looks wrong") fills it, or he types. The storekeeper sees the note on the sheet and fixes the **same** count. | ☐ OK ☐ Other quick picks: |
| G10 | ✅ | **While a count is with the owner.** | The storekeeper can look at the sheet but not change it. The owner can send it back if it needs a fix. | ☐ OK ☐ Change: |
| G11 | ❓ | **Who is told what.** | Owner: "count waiting" when it is sent. Storekeeper: "recount needed" (with the owner's note) or "approved". It shows once, at the top of the next new chat, and is then marked read. Email to the owner comes with purchasing (milestone 6). | ☐ OK ☐ Change: |
| G12 | ❓ | **If any stock is recorded after the opening count started.** | Approving it is refused ("it would count that stock twice"); the owner sends it back. Starting an opening count when stock already exists is refused too. | ☐ OK ☐ Change: |
| G13 | ❓ | **Count date.** | May be today or earlier, never in the future. | ☐ OK ☐ Change: |
| G14 | ❓ | **Who may count.** | Storekeeper and owner both (the owner as back-up). Only the owner approves or sends back. | ☐ OK ☐ Change: |
| G15 | ❓ | **Stock value.** | "What is my total stock value?" is owner only (see A9). It uses each material's running average. | ☐ OK ☐ Storekeeper may see: |

---

## H. Added in milestone 5 — customers' POs, jobs and the BOM

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| H1 | ✅ | **A repeat order is a new job with a new BOM.** | Nothing is ever copied from an old job. "Same as last time" still asks for the BOM. | ☐ OK ☐ Change: |
| H2 | ✅ | **BOM quantities are per piece.** | The total for the whole job is worked out and shown before saving. If a number sounds like a total ("9.2 kg for this job") the assistant asks first. | ☐ OK ☐ Change: |
| H3 | ❓ | **Grams and millilitres on the BOM form.** | Wire and varnish lines start in grams and millilitres (how the shop says it); the system keeps kilograms and litres. 18.4 g is stored as 0.0184 kg and the total shows in kg. | ☐ OK ☐ Change: |
| H4 | ❓ | **Pieces per piece.** | A BOM line for pieces (cores, bobbins) must be a whole number: "2.5 cores each" is refused and asks about the unit. | ☐ OK ☐ Change: |
| H5 | ❓ | **"Unusual" numbers are asked once.** | More than **1,00,000 pieces** on a job, or less than **0.0001** (kg, L, m) per piece on a BOM line, shows "Is that right?" with a tick. | ☐ OK ☐ Limits: |
| H6 | ❓ | **A customer PO.** | Unique per customer (any capital or spacing counts as the same). A second entry of the same number says "already recorded" and adds nothing. Each item released under an open PO is its own job. | ☐ OK ☐ Change: |
| H7 | ❓ | **Job date.** | Today by default; any date may be typed. A due date cannot be before the job date. | ☐ OK ☐ Change: |
| H8 | ✅ | **A sample is its own job** linked to the production job it comes before (a sample of a sample is refused). Its cost is the company's. | | ☐ OK ☐ Change: |
| H9 | ❓ | **Changing the BOM.** | Allowed only while nothing has been issued to the job; it replaces the whole BOM. After that, extra material is a top-up issue. | ☐ OK ☐ Change: |
| H10 | ❓ | **Cancelling a job.** | Only while nothing has been issued, with a reason, and not while a sample job still hangs under it. The job stays in the list as "Cancelled". | ☐ OK ☐ Change: |
| H11 | ❓ | **The shortage check.** | After a BOM is saved the system compares what the job still needs with what is in stock (it does not count what other open jobs also need) and offers a purchase order for the shortfall. | ☐ OK ☐ Also count other jobs: |
| H12 | ❓ | **Settings for the owner.** | The owner has "Settings" in the menu under his name. It is a form, so it works even when the assistant is off. | ☐ OK ☐ Change: |

---

## I. Added in milestone 6 — purchasing and receiving

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| I1 | ✅ | **The approval limit.** | Read from Settings every time (₹50,000 to start). A PO **above** it waits for the owner; **at or below** is approved at once. The storekeeper is told which happened. The limit is compared with the total **including GST**. | ☐ OK ☐ Change: |
| I2 | ✅ | **Rates are typed, never invented.** | The form shows the last rate paid as a hint with a "Use ₹812" button; nobody and nothing fills a rate in. | ☐ OK ☐ Change: |
| I3 | ❓ | **A rate far from the last one.** | Under **half** or over **double** the last rate paid for that material: the form asks "is that right?" once. | ☐ OK ☐ Limits: |
| I4 | ❓ | **Approved POs cannot be edited.** | Cancel it (only while nothing has come) and raise it again. | ☐ OK ☐ Change: |
| I5 | ✅ | **The owner approves or rejects, one at a time,** with what he needs on the card: supplier, every line, the total, the job. A rejection needs a reason; quick picks: "The rate is too high", "Not needed now", "Wrong supplier", "Order less". | | ☐ OK ☐ Other picks: |
| I6 | ❓ | **Rejected goods in the ledger.** (A2, the same question) | A receipt posts a RECEIPT for **everything that arrived** and a REJECT_RETURN for what was sent back. Stock ends right. **One side effect: the average price is worked out as if the rejected pieces had come in. Example: 100 kg at ₹800 in stock, 50 kg arrive at ₹812 and 3 kg go back: this way the average is ₹804.00; "accepted only" gives ₹803.81.** The other way posts only the accepted quantity and notes the rejection on the receipt. | ☐ (b) as built ☐ (a) accepted only: |
| I7 | ❓ | **A receipt's date.** | Today or earlier, never the future, and not before the **first of this month**. | ☐ OK ☐ Change: |
| I8 | ❓ | **Material arriving for a PO the owner has not approved.** | Allowed after a tick ("has it really arrived?"); the PO stays waiting for him and he is told. | ☐ OK ☐ Not allowed: |
| I9 | ❓ | **A rate that moved after a receipt.** | More than **5%** from the last receipt of that material: the storekeeper is told, and so is the owner. (The acceptance script's example, ₹812 to ₹845, is 4.1%, so at 5% it would not be flagged.) | ☐ 5% ☐ Lower: ___% |
| I10 | ❓ | **Email to the owner.** | If email is set up on Railway, the owner gets an email for: a PO or a count waiting, a rate that moved. Only him. It goes to the "Owner notification email" in Settings. | Which address: ____________ |
| I11 | ❓ | **Over-delivery.** | If more arrives than was ordered it is received as it is (no stop). The PO shows as received. | ☐ OK ☐ Warn / refuse: |
| I12 | ❓ | **Who may receive stock or raise a PO.** | Storekeeper and owner both. | ☐ OK ☐ Change: |

---

## J. Added in milestone 7 — giving out, taking back, closing, scrap, corrections

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| J1 | ✅ | **Material is given out all at once, against the BOM.** | "Issue for job 31" gives out everything the BOM still needs, once; a second press finds nothing left. The form lists each material with its quantity and unit before anything is given out. | ☐ OK ☐ Change: |
| J2 | ❓ | **Extra material (rework).** | More than the BOM needs, or a material that is not on the BOM, can only go out ticked **"Extra, for rework"**. It is marked in the history and shown as "extra" when the owner asks whether a job used more than planned. | ☐ OK ☐ Change: |
| J3 | ✅ | **Stock may go below zero.** | It is allowed, recorded, said in one sentence, and the owner is told. Nobody is blocked or lectured. | ☐ OK ☐ Change: |
| J4 | ❓ | **A standing material falling below its minimum.** | Said, and the **owner and the other storekeepers** are told. A "Raise a PO for …" button offers the shortfall (no rate). Told only when this issue is the one that crosses the minimum. | ☐ OK ☐ Also tell the one who gave it out: |
| J5 | ✅ | **Returns.** | Go back in at the **current average price** (never typed). Only what is out with that job can come back. | ☐ OK ☐ Change: |
| J6 | ❓ | **After a job is closed.** | Nothing can be returned to it or reversed on it, because its cost is fixed. If something was forgotten, there is no way to add it yet. | ☐ OK ☐ Allow the owner to reopen a job: |
| J7 | ✅ | **Closing a job asks what came back.** | If material went out and none came back, the form asks "Did any material come back?" and needs "Nothing came back" ticked. Never assumed. | ☐ OK ☐ Change: |
| J8 | ❓ | **A job with nothing given out cannot be closed.** | It says to cancel it instead. | ☐ OK ☐ Change: |
| J9 | ❓ | **Who sees what a job cost.** | The **owner** is shown the material cost and the cost per piece when a job closes. The storekeeper is told the job is closed and that the cost is in the owner's report. | ☐ OK ☐ Storekeeper may see: |
| J10 | ❓ | **A job that used too much.** | When a job closes, any material used more than **5% over** its BOM is said and the owner is told. | ☐ 5% ☐ Change to ___%: |
| J11 | ❓ | **A sample job.** | Closes like any job; its saved card says its cost stays with the company. Reports will show it separately. | ☐ OK ☐ Change: |
| J12 | ❓ | **Scrap.** | Only a material marked as scrap takes scrap. Scrap comes in at no value. A sale is to one of your customers, with the rate typed, never in the future. Selling more than collected is recorded and **flagged**. The owner's "scrap sold against collected" shows collected, sold, on hand and the sale value. | ☐ OK ☐ Change: |
| J13 | ❓ | **Corrections (reversals).** | **Owner only**, with a reason. Both rows stay. Can be reversed: an issue, a return, scrap in, a scrap sale, and a whole receipt. Cannot: opening stock and count adjustments (the next count corrects them), a reversal, goods sent back, a receipt that had part sent back, anything on a closed job. Once per entry. | ☐ OK ☐ Change: |
| J14 | ❓ | **At what price a reversal comes back.** | An entry that took stock out comes back at the price it went out at. An entry that brought stock in is taken out at the current average. | ☐ OK ☐ Change: |
| J15 | ❓ | **Who is told of a reversal.** | The person who made the entry, with the owner's reason, at the top of their next new chat. | ☐ OK ☐ Also all storekeepers: |

## K. Added in milestone 8 — the leak report, count history, job costs, what-ifs and activity

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| K1 | ❓ | **What counts as "a leak".** | The leak report reads only **approved monthly counts**. The opening count is never in it, and a count still with you (or sent back) is not in it yet. For each material it says: differed in X of Y counts, how much was short in total, what that is worth, how many differences nobody explained, and the reasons given. Biggest rupee value first. | ☐ OK ☐ Change: |
| K2 | ❓ | **What a difference is "worth".** | Quantity × the material's **average price today** (not the price on the day of the count). It is the same sum the database view does. | ☐ OK ☐ Use the price on the day of the count: |
| K3 | ❓ | **"Not explained".** | A difference with no reason, or with "Don't know", counts as not explained. A count that matches is never counted as one. | ☐ OK ☐ Change: |
| K4 | ✅ | **Nothing about who is to blame.** | The assistant gives numbers and facts and says the system records differences and who counted, not who is at fault. Asked "is someone stealing?", it does not guess. | ☐ OK ☐ Change: |
| K5 | ❓ | **Who may see a count's history and who counted.** | **Both** the storekeeper and the owner see every count of a material: what the system said, what was counted, the reason and who counted. The leak report and everything below are the owner's. | ☐ OK ☐ Owner only: |
| K6 | ❓ | **Who counted.** | The person who entered that line (the count sheet's save counts too). If that is not recorded, the person who started the count. | ☐ OK ☐ Change: |
| K7 | ❓ | **Job cost report.** | By default the jobs **closed** in the period, with the cost stored when they closed. "Include open jobs" adds the cost so far. All jobs under one customer PO can be shown, each costed separately. Cancelled jobs are never in it. | ☐ OK ☐ Change: |
| K8 | ❓ | **The what-if ("if copper goes to ₹900").** | Prices what each job that is not closed **needs** (its BOM, or more if more has gone out) at today's average prices, against the same with one material's price changed. Nothing is saved and no price changes. A material with no price yet counts as nothing, and the answer says so. | ☐ OK ☐ Change how it is worked out: |
| K9 | ❓ | **Activity log.** | The owner can ask who did what and when, from today or any day, for one person, one kind of action or one job, and whether it came through the chat assistant, a form, a button or a page. Newest first, 50 at a time. | ☐ OK ☐ Change: |

## L. Added in milestones 9 and 10 — reports, printouts, downloads, sharing, the demo copy, logins

| # | Status | The question | What we did | Owner says |
|---|---|---|---|---|
| L1 | ❓ | **Company letterhead on printouts.** | The five printouts (purchase order, goods receipt note, issue slip, count sheet, job cost sheet) carry the company name, address, GSTIN, state and phone from **Settings**. Until you fill them in, the name reads "Vijaya Electronics" and the rest is left out. The purchase order shows CGST + SGST when your state is the supplier's state and IGST when it is not. | Name / address / GSTIN / state / phone: ____________ |
| L2 | ❓ | **A purchase order not yet approved prints with a "NOT APPROVED" mark.** | So nobody sends it to a supplier by mistake. It prints clean once the owner approves it. | ☐ OK ☐ Do not allow printing until approved: |
| L3 | ❓ | **No tax invoice, delivery challan or gate pass.** | Only the five printouts exist. Anything else is refused in words. | ☐ OK ☐ Add: ____________ |
| L4 | ❓ | **Who can print what.** | Storekeeper and owner: purchase order, goods receipt note, issue slip, count sheet. **Owner only:** the job cost sheet (it shows what the job cost). | ☐ OK ☐ Change: |
| L5 | ✅ | **Reports are asked for, not volunteered.** | The assistant makes a report, memo, SOP or diagram only when asked. A fact is a sentence; a short list is a table in the chat. Reports always show today's numbers when opened, with "As of hh:mm" and the tools they read at the bottom. | ☐ OK ☐ Change: |
| L6 | ❓ | **Downloads.** | Any report can be downloaded as PDF, Word, Excel, CSV, Markdown or a picture (a page, as PDF, picture, Excel or CSV only). The file is made on the server at that moment, with the **downloader's** permissions: the storekeeper cannot download an owner report. Every download is in the activity log. | ☐ OK ☐ Change: |
| L7 | ❓ | **Sharing with the storekeeper.** | Only the owner shares. The storekeeper gets a **frozen copy of one version**; a later edit changes nothing for him; "Stop sharing" removes it from his Saved at once. A report that reads owner-only data (stock value total, leak, job cost, scrap sales, activity) cannot be shared; the form says which part. | ☐ OK ☐ Change: |
| L8 | ❓ | **Limits.** | 20 reports made or changed per person per hour; 100 versions per report; a picture over 16,000 px tall is refused (offer PDF). | ☐ OK ☐ Change: |
| L9 | ❓ | **How long a login lasts.** | The storekeeper (the shared office PC) is logged out after **12 hours without use**. The owner's phone stays logged in for **30 days**. Resetting someone's password logs them out everywhere. | ☐ OK ☐ Change: Storekeeper ___h / Owner ___ days |
| L10 | ❓ | **The demo copy.** | Set `DEMO_MODE=true` on a demo Railway service only. It fills a month of believable stock, jobs, purchase orders, receipts, counts and leaks through the real tools. The owner says "start the demo again" to wipe it and rebuild (a form asks for a tick first; it cannot run on the real copy). | ☐ OK ☐ Change what the demo month shows: |
| L11 | ❓ | **On the phone.** | The app can be added to the home screen (installable, with an icon). It shows an offline notice when there is no network; it never stores stock or any business data on the phone. | ☐ OK ☐ Change: |
| L12 | ❓ | **Railway needs two extra programs** for Word and PDF files: Chromium and pandoc. `nixpacks.toml` installs them. If a deploy shows "downloads are not available", this is why (see `docs/DEPLOY.md`). | ☐ Done ☐ Need help: |

## M. Added after the client's own paperwork (2026-10-20): part numbers, their PO and work order

See `docs/CLIENT_TEMPLATES.md`. None of this is built yet; these are the questions that decide how.

| # | Status | The question | Why it matters | Owner says |
|---|---|---|---|---|
| M1 | ❓ | **Whose number is the part number?** | The customer's (Medha's `90301030002`)? Or does Vijaya also have its own? One product could have both. | |
| M2 | ❓ | **Is a part number the same for every customer, or can two customers have the same one?** | Decides whether a part number is unique on its own. | |
| M3 | ❓ | **Does the same part number come back in later orders?** | Today's rule says a repeat order is a fresh job and a fresh BOM, never copied. If parts repeat, a part would carry its BOM and a new job would start from it. | ☐ Same BOM each time ☐ Changes every time ☐ Sometimes |
| M4 | ❓ | **Where does the BOM come from?** | The work order shows a BOM per piece against a part. Who writes it, and when does it change? | |
| M5 | ❓ | **Customer PO lines.** | The picture looks like part, description, quantity from a customer's order. Does the order also carry a rate and a delivery date for each part? | |
| M6 | ❓ | **Jobs and work orders: one per part?** | A work order has one customer part number and one quantity. Is a "job" the same thing as a work order? | |
| M7 | ❓ | **Do raw materials also have codes?** | The work order has a "Product Code" for each material. Is that their own item code? Must the storekeeper see and type it? (Today materials are found by name only.) | |
| M8 | ❓ | **What is the IGIR number?** | Printed beside each material on the work order. Is it the receipt (goods inward inspection) the material came in on? Should the issue say which receipt it was taken from? | |
| M9 | ❓ | **Print the work order in their layout?** | Replace our issue slip with their form `VEC 47.001 Rev-01`, with Requested by / Issued by / Received by. | ☐ Yes, exactly ☐ Close is fine |
| M10 | ❓ | **Where do PO numbers come from?** | They number POs in their accounts program (147, 178, 229 and a reference with a supplier code). Do we keep our own numbers, or must ours match theirs? | |
| M11 | ❓ | **POs changed after they went out ("-Amended").** | Our rule says an approved PO cannot be changed. They amend. How should it work? | |
| M12 | ❓ | **A charge on a PO** (for example "Cylinder Charges"). | A PO line that is a charge, not stock. Allowed? | |
| M13 | ❓ | **A different unit on the PO than in stock** (tape described in metres, bought in Nos; varnish in kg drums, bought in Nos). | Our PO line uses the material's own unit. | |
| M14 | ❓ | **Round-off and amount in words** on the PO. | They print both. We print neither. | ☐ Add both |
| M15 | ❓ | **A due date on every PO line**, and "Dispatched through", "Terms of payment", "Terms of delivery". | They have them (mostly empty). | |
| M16 | ❓ | **Wire by gauge.** | Each gauge is a separate item with its own rate (17 SWG to 29 SWG, SS and NON SS). OK to hold each as its own material? | |
| M17 | ❓ | **Tax invoices.** | They are made in the accounts program with the e-invoice and e-way bill. Do you want anything from us for dispatch (a delivery challan by part number), or do we leave invoices alone? | |
| M18 | ❓ | **Margin by part number.** | We know the cost of a job and, from the customer's order, the rate per piece. Do you want a report of margin per part number? | |
| M19 | ❓ | **An urgent request from a customer that is a message, not a PO.** | The picture came with the words "Need urgent qty for E30V due to E36 bobbin shortages": four parts and how many of each, wanted urgently because of a shortage of one bobbin. We have no "urgent" yet. Where should such a request live? | ☐ As a normal customer PO ☐ As a job marked urgent ☐ Just a list we look at |
| M20 | ❓ | **Prices change with every order.** | The rate the customer pays is typed on each PO line (the owner only) and can be changed later with "Change a PO line". What material costs are worked out at is today's average purchase price, so it moves with every receipt by itself; the usual BOM holds quantities only, never a price. | ☐ OK ☐ Change: |

### M — Kasi's answers on 2026-10-20, and what was done about each

| # | Answer | What was done |
|---|---|---|
| M1, M2 | "Yes, they share." | Read as: the same part number can exist for two customers. A part belongs to one customer and is unique per customer. **To confirm with the client:** is the number the customer's own, and could one customer have the same number twice? |
| M3 | "Yes, it comes back"; "the customer can order it again" | Built. A part keeps its usual BOM; a new job for it starts from that BOM, shown on the BOM form to check; the job keeps its own copy. **Not answered:** is the BOM the same each time, or does it change? (It is a starting point, never silently copied.) |
| M4 | (not answered) | The first BOM made for a part becomes its usual one; it is changed with "set part BOM". **To ask the client:** who writes it and when does it change? |
| M5 | "The picture's name is the request that came with that pic": **"Need urgent qty for E30V due to E36 bobbin shortages"** | So the four lines are an urgent request from the customer, not a PO. Customer POs list parts and pieces (the owner may type the rate a piece; a delivery date per line may be given), but there is no "urgent" mark yet: see M19. |
| M6 | "Yes" | A job is the work order: one part, one quantity. The issue slip is now the **work order**, in our own design. |
| M7 | "Yes" | Materials have an optional **item code**, typed and shown, found by search. Their own work-order column "Product Code". |
| M8 | "I don't know." | Left out of our work order. **To ask the client:** what is the IGIR number printed beside each material? |
| M9 | "No, design your own." | Done: part number, customer PO and date, item code, one-piece quantity, required, given out, balance, and signature lines for planning, issuer and receiver. |
| M10 | "I don't know what you saw in the bills." | Their purchase orders are numbered in their accounts program by a running voucher number (147 on 13 August, 178 on 8 September, 229 on 7 October), printed with a reference like `VE/MW-229/2026-2027` (a short supplier code, the voucher number, the year). We **kept our own numbers** (PO-2627-0001). **To ask the client:** must ours match theirs? If so we need a short code for each supplier (MW for Mahalakshmi Wires, ASPL for Arbital) and the number to start from. |
| M11 | "He said there are open POs." | Read as: a PO that is still open may be changed. **Not built yet** (our rule stays: an approved PO is not edited). To confirm what he means, and what may change (quantity, rate, a line added, a line removed) and who must approve it again. |
| M12 | "I don't understand." | In plain words: on the packing-tape order there is a line "Cylinder Charges, 2 × ₹9,000": something we pay for that is not stock and never arrives on the shelf. Question for the client: do some of your purchase orders carry a line like that? **Not built** until answered. |
| M13 | (explained) | No change needed: keep each material in the unit it is bought in (a roll of tape as one roll, not metres). |
| M14, M15 | "OK"; then (2026-10-23) "let's not round, for now" | The purchase order prints the **amount in words** in lakhs and crores and the delivery date on each line (the PO's date; per-line dates are not stored). **Not rounded**: the printed total is the saved total to the paisa. (Round-off was built, then taken out.) |
| M16 | "OK" | Each gauge is its own material. Nothing to change. |
| M17 | "If it's easy, go ahead." | **Not built.** A delivery challan needs a record of what was sent and how many (we have none for finished goods), so it is not a quick change. Say if you want it as the next step. |
| M18 | "OK" | Built: `get_margin_by_part` (owner only): closed jobs by part, material cost a piece, the rate on the PO line, margin. **Material only**; labour and running costs are not in it. |
| M19 | (2026-10-23) The picture's name is **"Need urgent qty for E30V due to E36 bobbin shortages"** | Asked to the client (first-pass question): where an urgent request that is a message, not a PO, should live. Nothing is built for "urgent" yet. |
| M20 | (2026-10-23) "OK, but the prices need to be updated every time, right?" | Yes, and they are, with nothing to remember: a part's usual BOM holds **quantities only**; the cost of a job uses today's average purchase price, so it moves with every receipt; the customer's rate is typed on each PO line (the owner only) and changed later with **Change a PO line** (`update_customer_po_line`, built). |

## N. The questions inside the app, Tamil and the microphone (2026-10-23)

Kasi's answers to the plan for putting these questions in the software, and what was done about each.

| # | Answer | What was done |
|---|---|---|
| N1 | Only the **owner** answers. | The Questions panel (top bar, the opening card's "N questions for you", "Questions for you" in the owner's menu) is the owner's; the storekeeper has no button and the tools refuse him. |
| N2 | English, with an option to translate to Tamil. | Every question can be read in Tamil (button "தமிழ்"); the saved answer is always the English choice. Same button on the assistant's answers and cards, for both roles. |
| N3 | "I will apply" (setting-type answers). | An answer is only saved and shown to Kasi (an email when `DECISIONS_NOTIFY_EMAIL` and mail are set up). Nothing changes in the software by itself. |
| N4 | "I don't understand" (the sign-off PDF). | Explained in plain words to Kasi: a one-page paper of the owner's answers that he signs, so there is a record of what he agreed. **Not built.** |
| N5 | The first 15–20 only. | 20 questions are marked "first": they are shown first, with "Show all of them" for the rest. |
| N6, N7 | "Do the sensible ones." | Email to Kasi when an answer arrives (if set up); **no** reminders; "I don't know, ask the client" moves a question to *Waiting for the client* with who he will ask, and gives a note to copy and send. The assistant does not ask on its own yet ("later"): the owner can open a question and press *Ask the assistant about this*, or ask in the chat. |
| N8 | Voice, as in the earlier project (Tamil, English or both). | A microphone beside the message box for both roles. The words land in the box; the person reads them and presses Send. Needs a Google (Gemini) key on the server; without it the button is not there. |

## O. The store's stock sheet, loaded as the starting stock (2026-11-06)

Kasi's rules: only the sheet **STOCK**; **MISC and CONS** are the things kept in stock, everything else is bought for each job; a row with no description is named **replace1, replace2 …**. What the sheet needed beyond that was decided the careful way and is listed here for the owner.

| # | Status | The question | What we did | Why | Owner says |
|---|---|---|---|---|---|
| O1 | ✅ | **Rates.** | Kasi: "leave it". The side table of rates on the sheet is **not used**. The 612 materials with stock have no rate yet, and the count cannot be sent to you until each has the rate from its last purchase invoice (never an estimate). | The sheet has quantities but no rates. | Where will the rates come from, and who types them? |
| O2 | ✅ | **Units for items the sheet leaves out.** | Kasi: "if you know these items give them a unit, if not put NOS". Enamel Remover (E-Sol) and Enamel Remover Arbital: **litres**. Dross Reducing Powder-18: **kilos**. "arbital" and "vaculoy" (not known to us): **pieces (NOS)**. PQ32/30 Core (no unit, quantity 0): **pieces**, like every other PQ32/30 core. | A unit can never be changed once a material exists. | Please say if any of these is wrong **before** stock goes in. |
| O3 | ✅ | **Pieces or kilos?** | Kasi: "make it kilos". **TY-19 E** and **TY-30 E** are in **kilos**, like TY-19 I and TY-30 I. TY-30 E's two rows (33 and 8.89) are added into one: 41.89 kg. | A fraction of a piece is not possible. | |
| O4 | ✅ | **Three thin wires (0.45, 0.5, 0.6 mm TIW)** are written in grams with quantities like 0.91. | Kasi: "ok". Added as **kilos**. | 0.91 grams of wire is nothing; 0.91 kilos is a spool. | |
| O5 | ✅ | **A core counted in pairs** (EE100 28 CF139 OL CORE, 10 pairs). | Kasi: "ok". Kept as **sets**. | There is no "pair" unit. | |
| O6 | ✅ | **Minimum levels for the 16 kept-in-stock items** (4 MISC, 12 CONS). | Kasi: "make it 5 units". **Minimum 5** (in each item's own unit) until you set the real ones. | The sheet has no minimums and the form needs one. | What should each minimum really be? |
| O7 | ✅ | **Part numbers.** | Kasi: "ok". 207 of the materials do **not** have an item code, because the same part number is written against several different descriptions on the sheet. The sheet's number is in each one's note. | Nobody can tell which description owns the number. | Can the store check and give the right number for each? |
| O8 | ✅ | **Rows that are not items.** | Kasi: "ok". Skipped: "Consumbles Items", "Production Maintenance", "ALL SAMPLE BOBBIN" (no kind, no number, quantity 0, "CHECK WITH ANI"). | They look like headings. | Who is Ani, and should the other "CHECK WITH ANI" rows stand? |
| O9 | ✅ | **Rows with no description** (7: a tape and six sleeves). | Kasi: "ok". Named replace1 … replace7, each with its part number (where it has a usable one), rack and shelf; six have no quantity. | Kasi's rule. | Who gives the real names? |
| O10 | ✅ | **Same item in more than one place.** | Kasi: "ok". Added into one material (32 rows); where each part was kept is in its note, and the first rack and shelf is the one shown. | A material has one name. | |
| O11 | ✅ | **The date of the quantities.** | Kasi: "yes, they will" recount. The quantities are a starting point on the opening count sheet; the store recounts and types the rates before sending it. | Stock moves. | |

## P. The tape list (2026-11-21)

Kasi sent the accounts program's workbook; its sheet **Tape** has 141 tape descriptions with part numbers. They were added as materials (131 after repeats were merged), kind TAPE, bought for each job, with the part number as the item code and no quantities.

| # | Status | The question | What we did | Why | Owner says |
|---|---|---|---|---|---|
| P1 | ❓ | **The unit of the tapes.** | Pieces (NOS), as the store's own stock sheet counts its tapes. | A unit cannot be changed once there is stock. | Pieces or rolls? (Say before any stock goes in.) |
| P2 | ❓ | **Two tapes with the same part number.** | The 24.0 mm and the 25.0 mm yellow tapes both say TY1046. Neither got the number (it is in each one's note). The pattern of the numbers suggests 25.0 mm is TY1048. | Nobody can tell which owns it. | What is the right number for each? |
| P3 | ❓ | **Tapes with no part number** (10: cotton tape, F-302 6 mm, T-090/R 7 mm, T-180 7 mm, two T-910U films, yellow 3 mm and 4 mm, and the two above). | Added with no item code. | The list has none. | Please give them. |
| P4 | ❓ | **Quantities of tape.** | None on the list. They join the opening count as **not counted yet**, so the store counts them (zero included) before the count is sent. | The accounts program shows tape in stock, but the store's own stock sheet lists only six tapes. | Is the tape on the shelf counted somewhere else? |
| P5 | ❓ | **Rack and shelf for the tapes.** | None given. | The list has none. | Where are they kept? |

## Q. The owner's files: the assistant reads any sheet, document, PDF or photo and makes the changes (2026-11-21)

Kasi asked for the client to update the system himself with sheets, documents and PDFs in any format and any order, with the assistant asking questions first. His answers to my twelve questions: owner only (attach and use); no sample files (no real format exists); never overwrite silently; ask every time the sheet disagrees with the system; a summary is enough (no row-by-row review); Excel `.xlsx` only; PDFs and photos may go to the model's provider; undo for 7 days; a cost limit of ₹1,000; no Tamil needed for this; build all of it (materials, then suppliers and customers, parts and bills of materials, then PDFs and photos).

Assumptions I made (please say if any is wrong)

| # | Status | The question | What we did | Why | Owner says |
|---|---|---|---|---|---|
| Q1 | ❓ | Is the ₹1,000 limit for reading PDFs and photos per month (or per week, or in total)? | The **₹1,000 limit is per calendar month** (India time), and counts only PDFs and photos. The assistant's ordinary chat is still limited by its own daily limit. | Sheets, CSV and Word files cost nothing to read. |  |
| Q2 | ❓ | Is 30 days the right time to keep the files he sends? | **Original files are kept 30 days**, then dropped (what was read from them too). | Long enough to come back to a half-done import; short enough not to hoard the client's papers. |  |
| Q3 | ❓ | Is it right that a file can only put quantities on the opening count? (If the client will send "stock now" sheets after go-live, that needs a different rule.) | **Quantities only go on the opening count**, and only while it is open. A file cannot add stock later (goods received, issues): those come from the receiving and issuing forms. | The opening count is the only way stock gets in without a purchase or an issue; it needs a rate for every material with stock, which no sheet gives. |  |
| Q4 | ❓ | Is it right to refuse old .xls files and files with macros? | **Old `.xls` and macro files are refused** with "save as .xlsx". | You said xlsx only. |  |
| Q5 | ❓ | Is that the right way to undo an import? | **Undo for 7 days** puts back only what nobody changed since; things it added are marked "no longer in use" (kept in the history, since nothing is ever deleted); a material only if no stock has moved on it; a filled blank cannot become blank again. | Undo must never overwrite somebody's later work. |  |
| Q6 | ❓ | Is it right that a unit is asked about, never guessed? | A **unit is never guessed**: from the sheet, a default you agreed to, or a question (the assistant suggests pieces when it does not know). | A unit cannot be changed once a material exists. |  |
| Q7 | ❓ | Should it ask even for blanks? | When the sheet and the system **disagree**, the assistant asks, and suggests "keep the system's". When the system has a **blank** and the sheet has a value, it fills it and says so (it is not an overwrite). | You said never overwrite silently. |  |
| Q8 | ❓ | Do you want customer POs next? | Customer PO lines, jobs and purchase orders **cannot be imported yet** (only materials, suppliers and customers, parts and their bills of materials, and opening quantities). | You listed those four. |  |

## R. The new stock workbook (2026-12-07)

The new copy of the rack-wise workbook was laid over the stock (see `docs/PROGRESS.md`). These are the things in it that were **not** applied, because they need the store to say.

| # | Status | The question | What we did | Why | Owner says |
|---|---|---|---|---|---|
| R1 | ❓ | Are the three big jumps on the STOCK sheet wrong (E16/8/5 N87 AL CORE 8,488 to 76,392; E16/8/5 N87 OL CORE 33,296 to 211,296; E30 14PIN BOBBIN (H) OLD 64 to 576)? | Kept the old quantities, as you said. | The first is exactly 9 times and looks like a formula or pack-size slip. | ☐ Old are right ☐ New are right: ___ |
| R2 | ❓ | Have the 29 core items that are on the old STOCK sheet but not the new one (for example ETD 54HP-400 OL CORE, EFD 25 HP-400 CORE, EE30 MSB3C OL CORE) been used up, moved, or just left off? | Left as they were, with their old quantity. | A sheet that leaves an item off does not say its stock is zero. | ☐ Used up (set to zero) ☐ Left off by mistake ☐ Moved: ___ |
| R3 | ❓ | Is the rack of E16/8/5 N87 OL CORE now R-31 (it was R-19)? | Left R-19. | The sheet and the system disagree. | ☐ R-31 ☐ R-19 |
| R4 | ❓ | On the 19.08.26 sheet, are "E42/21/15 N87 OL 831" and "EE42/21/15 N87 OL 8,736" one core (831 + 8,736 = 9,567, which is what the system has)? And is "R36/38/25 T38 COATED 91" a new material? | Neither applied; the system keeps 9,567 for the first and has nothing for the second. | One could be a spelling difference; the other is not in the list. | ☐ Same core, no change ☐ New material: unit ___ |
| R5 | ❓ | The recounts applied from the dated sheets with big jumps: EE20/10/6 N27 AL82.5 4,841 to 484 (a tenth) and sleeve 6 mm black 100 to 600. Are they right? | Applied, as you said the dated sheets go on top. | A dropped or added zero is easy to make. | ☐ Right ☐ Wrong: it is ___ |

