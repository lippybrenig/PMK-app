# PM Kitchens App — Deployment Guide
## Getting live tonight on a free Vercel URL

---

## STEP 1 — Create a GitHub account (2 minutes)
1. Go to **github.com**
2. Click "Sign up"
3. Use any email — it's free
4. Verify your email

---

## STEP 2 — Create a new repository (2 minutes)
1. Once logged in, click the **+** icon top right → "New repository"
2. Name it: **pmk-app**
3. Set it to **Private** (important — keeps your business data private)
4. Click "Create repository"

---

## STEP 3 — Upload the app files (3 minutes)
1. On your new repository page, click **"uploading an existing file"**
2. Open the **pmk-app** folder from the zip you downloaded
3. Drag ALL the files and folders into the GitHub upload area:
   - `package.json`
   - `vite.config.js`
   - `index.html`
   - `src/` folder (drag the whole folder)
   - `public/` folder (drag the whole folder)
4. At the bottom, click **"Commit changes"**

---

## STEP 4 — Deploy on Vercel (3 minutes)
1. Go to **vercel.com**
2. Click "Sign Up" → choose "Continue with GitHub" (uses the account you just made)
3. Click **"Add New Project"**
4. You'll see your **pmk-app** repository — click **"Import"**
5. Vercel will auto-detect it's a Vite/React app — don't change any settings
6. Click **"Deploy"**
7. Wait about 60 seconds...
8. 🎉 You'll get a URL like: **pmk-app-xyz.vercel.app**

That's your live app! Share that link with your team tonight.

---

## STEP 5 — Change the default passwords
The app comes with default passwords for each team member.
**Change these before sharing with your team.**

Open `src/App.jsx` and find this section near the top (around line 10):

```
const USERS = [
  { name: "Director",  password: "pmk-director",  role: "admin"   },
  { name: "Rivki",     password: "pmk-rivki",     role: "sales"   },
  ...
```

Change each password to something memorable for each person.
Then re-upload the file to GitHub — Vercel will automatically redeploy.

---

## TOMORROW — Move to app.philipmorrison.co.uk

Once your hosting company responds, ask them to add this DNS record:

| Type  | Name | Value                  |
|-------|------|------------------------|
| CNAME | app  | cname.vercel-dns.com   |

Then in Vercel:
1. Go to your project → Settings → Domains
2. Add `app.philipmorrison.co.uk`
3. Vercel will verify the DNS and issue an SSL certificate automatically

Your app will then be live at **https://app.philipmorrison.co.uk**
The vercel.app URL will still work too — it redirects automatically.

---

## XERO CONNECTION (when ready)

Once the app is live at app.philipmorrison.co.uk:

1. Go to developer.xero.com → sign in with your Xero credentials
2. My Apps → New App
3. Fill in:
   - App name: PM Kitchens
   - OAuth 2.0 redirect URI: https://app.philipmorrison.co.uk/auth/callback
4. Copy the **Client ID** and **Client Secret**
5. Come back to this chat and share those — I will add them to the app config

---

## TEAM LOGIN DETAILS (defaults — change these!)

| Name     | Default Password   | Role       |
|----------|--------------------|------------|
| Director | pmk-director       | Admin      |
| Rivki    | pmk-rivki          | Sales      |
| Zara     | pmk-zara           | Design     |
| Ephraim  | pmk-ephraim        | Orders     |
| Yonatan  | pmk-yonatan        | Orders     |
| Shmuly   | pmk-shmuly         | Site       |
| Duli     | pmk-duli           | Fitter     |
| Andrei   | pmk-andrei         | Fitter     |
| Nicolae  | pmk-nicolae        | Fitter     |
| Leon     | pmk-leon           | Delivery   |

---

Questions? Come back to this chat — I can walk you through any step.
