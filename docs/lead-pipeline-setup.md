# Lead pipeline setup (Google Sheet + Gmail alerts)

This is the one-time setup on the client's Google account. It connects the website's
lead forms to a Google Sheet and sends an alert email for every new lead to
**njsinfraprojects9@gmail.com**.

```
Website form ──POST──▶ /api/lead (Vercel) ──POST + secret──▶ Apps Script Web App
                                                              ├─▶ adds row to "NJS Website Leads" sheet
                                                              └─▶ emails njsinfraprojects9@gmail.com
```

The website's `/api/lead` route needs two Vercel environment variables:

| Variable | Value |
| --- | --- |
| `LEAD_WEBHOOK_URL` | Apps Script Web App URL (ends with `/exec`) |
| `LEAD_WEBHOOK_SECRET` | The same long random secret you put in `Code.gs` |

Until both variables are set, forms show the "Couldn't send automatically" message with
WhatsApp/Email fallbacks (they will not be lost, but no Sheet row or email is created).

---

## Step 1 — Create the Google Sheet

1. Sign in to Google as **njsinfraprojects9@gmail.com** (or whichever account should own
   the leads).
2. Go to <https://sheets.new> and create a spreadsheet named **NJS Website Leads**.
3. No need to add tabs or headers — the script creates a tab named **Leads** with headers
   on the first submission (or you can run `doPost` test; see Step 5).

## Step 2 — Add the Apps Script

1. In the spreadsheet, click **Extensions → Apps Script**.
2. Delete the placeholder `myFunction()` code.
3. Open `integrations/google-apps-script/Code.gs` from this repo and paste the whole file
   into the editor.
4. Change the `SHARED_SECRET` line to a long random string — at least 32 characters, e.g.
   generate one with `openssl rand -hex 24` in Terminal, or make up a long mix of letters
   and numbers. Keep a copy — you need the exact same value in Vercel.
5. Click **Save** (💾 icon) and name the project `NJS Lead Webhook`.

## Step 3 — Deploy as a Web App

1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Fill in:
   - **Description:** `Website lead webhook`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone` *(required so the Vercel server can reach it; requests
     without the secret are rejected)*
4. Click **Deploy**.
5. A Google authorisation screen appears: click **Authorize access** → pick the Google
   account → **Advanced** → **Go to NJS Lead Webhook (unsafe)** → **Allow**. (The "unsafe"
   warning is Google's standard warning for your own unpublished script; the script only
   uses the Sheet you created and Gmail to email you.)
6. Copy the **Web app URL** shown (it ends in `/exec`). Example:
   `https://script.google.com/macros/s/AKfycb.../exec`

> If you edit the script later, use **Deploy → Manage deployments → (pencil icon) → Version:
> New version → Deploy** so the same `/exec` URL picks up the changes.

## Step 4 — Add the environment variables in Vercel

1. Open <https://vercel.com> → project **njs-infra-projects** → **Settings → Environment
   Variables**.
2. Add two variables (tick **Production**, **Preview** and **Development** for both):
   - `LEAD_WEBHOOK_URL` = the `/exec` URL from Step 3.
   - `LEAD_WEBHOOK_SECRET` = the exact secret from `Code.gs`.
3. Save.
4. Redeploy so the new variables take effect: **Deployments → latest deployment → ⋯ →
   Redeploy** (do this after PR 2 is merged, or redeploy the PR preview after adding the
   variables).

## Step 5 — Test

1. Open the `/exec` URL in a browser. You should see:
   `{"ok":true,"service":"njs-lead-webhook"}`. This confirms the deployment is live
   (it does not reveal the secret or create a row).
2. Open the live website, submit the **Request a Site Visit** form with your own number.
3. Check:
   - the **Leads** tab in the Google Sheet has a new row,
   - **njsinfraprojects9@gmail.com** received an email titled
     `New website lead — …`.
4. Open any project photo on the website → click **Get a callback** → enter your number →
   **Request callback**. Check the Sheet and inbox again (Source should be
   *Project photo callback*).

## What the sheet columns mean

| Column | Notes |
| --- | --- |
| Received At (IST) | Time the script received the lead, India time |
| Name | Optional for the project callback form |
| Phone | 10-digit Indian mobile number |
| Email | Optional (site visit form only) |
| Source | *Site visit form* or *Project photo callback* |
| Project / Category | Which project photo the visitor was viewing (photo callback only) |
| Region | Dombivli / Kalyan / Thane / Navi Mumbai / MMR (site visit form) |
| Space Type | Residential / Commercial |
| Scope | Turnkey / Civil Finishing / Carpentry / Electrical & MEP |
| Notes | Project brief typed by the visitor |
| Page / Referrer | Where on the site they submitted from and which site referred them |
| UTM Source / Medium / Campaign | Campaign parameters, if the visitor arrived via a tagged link |
| Consent | Version of the consent text they agreed to (e.g. `privacy-v1`) |

There is deliberately **no Status column**.

## Responding to a lead

- Call or WhatsApp the number within working hours (Mon–Sat, 9:30 AM–7:00 PM). The site
  promises: *“We'll call you back within the working hours (Mon–Sat, 9:30 AM–7:00 PM)”*.
- For the **Project photo callback** source, open the matching project photo on the website
  before calling so you know which finish they liked.
- If the visitor used the site visit form, they can also be replied to by email if they gave
  one.

## Troubleshooting

| Symptom | Likely fix |
| --- | --- |
| Form shows “Couldn't send automatically” | One of the Vercel env vars is missing/wrong, or you edited env vars without redeploying. |
| `{"ok":false,"error":"unauthorized"}` when testing | `LEAD_WEBHOOK_SECRET` in Vercel and `SHARED_SECRET` in `Code.gs` do not match. |
| No row appears | The deployment's “Who has access” is not **Anyone**, or the script is not bound to the spreadsheet (use **Extensions → Apps Script** from inside the sheet). |
| Row appears but no email | Check Gmail spam/quota, and that `ALERT_EMAIL` is `njsinfraprojects9@gmail.com`. Apps Script free consumer accounts have a daily email limit (100 recipients/day — plenty for leads). |
| Leads not received after changing the script | Redeploy a **New version** of the web app (Manage deployments → pencil icon). |
