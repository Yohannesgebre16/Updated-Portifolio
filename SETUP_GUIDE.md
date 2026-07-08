# 🚀 Yohannes Portfolio — Local Setup Guide

## Prerequisites

Make sure you have these installed on your PC:
- **Node.js** (v18 or newer) — download from https://nodejs.org
- **npm** (comes with Node.js) or **bun** (optional, faster) — https://bun.sh

> If you're not sure, open your terminal (Command Prompt / PowerShell on Windows, Terminal on Mac) and run: `node -v`
> If you see a version number like `v20.x.x`, you're good!

---

## Step-by-Step Setup

### Step 1: Extract the ZIP

1. Right-click the ZIP file → **Extract All...** (Windows) or double-click (Mac)
2. Move the extracted folder to wherever you want your project to live
3. Open your terminal and navigate into the folder:
   ```
   cd path/to/extracted-folder
   ```

### Step 2: Create the .env File

1. In the project folder, find the file called `.env.example`
2. **Copy it** and rename the copy to `.env` (exactly that — no extension after the dot)
   - **Windows**: Right-click → Copy, then right-click → Paste, rename to `.env`
   - **Mac/Linux**: In terminal: `cp .env.example .env`
3. Open `.env` in any text editor (VS Code, Notepad, etc.)

### Step 3: Install Dependencies

In your terminal (inside the project folder), run:

```
npm install
```

This will download all the packages needed. It may take 1-2 minutes.

> **If using bun instead of npm:** Run `bun install` instead.

### Step 4: Set Up the Database

In your terminal, run:

```
npx prisma db push
```

This creates the SQLite database file. You should see a "Your database is now in sync" message.

### Step 5: Start the Development Server

```
npm run dev
```

> **If using bun:** Run `bun run dev` instead.

You should see:
```
✓ Ready in 2.3s
○ Local:    http://localhost:3000
```

Open **http://localhost:3000** in your browser — your portfolio is live! 🎉

---

## 📧 Setting Up Email for the Contact Form (Resend — FREE)

By default, when someone submits the contact form, their message is **saved to your database** but **no email is sent**. To receive email notifications, follow these steps:

### Step 5a: Create a Resend Account

1. Go to **https://resend.com/signup**
2. Sign up using your **GitHub account** or **email** (it's free — 3,000 emails/month!)
3. Check your email and **verify your account**

### Step 5b: Get Your API Key

1. After logging in, go to **https://resend.com/api-keys**
2. Click the **"Create API Key"** button
3. Give it a name (e.g., "Portfolio Contact Form")
4. Leave the permission as "Sending access"
5. Click **"Add"**
6. **Copy the API key** (it starts with `re_` like `re_abc123xyz456`)
   > ⚠️ You can only see this key ONCE — copy it now!

### Step 5c: Add the Key to Your Project

1. Open your `.env` file in the project folder
2. Find this line:
   ```
   RESEND_API_KEY=your_resend_api_key_here
   ```
3. Replace `your_resend_api_key_here` with your actual key:
   ```
   RESEND_API_KEY=re_abc123xyz456
   ```
4. Save the file

### Step 5d: Restart Your Server

1. In your terminal, press **Ctrl + C** to stop the server
2. Run `npm run dev` again to restart it

### Step 5e: Test It!

1. Open http://localhost:3000 in your browser
2. Scroll down to the **Contact** section
3. Fill out the form with your real email
4. Click **Send Message**
5. Check your inbox (yohannesgebre390@gmail.com) — you should get:
   - A notification email with the sender's message
   - The sender also gets an auto-reply confirming you received it

> **Note:** The first email might take 30-60 seconds to arrive. Check your **Spam/Junk** folder too. If using a custom domain, you'll need to verify it in Resend settings (the free `onboarding@resend.dev` sender works immediately).

---

## 📁 Project Structure (Quick Reference)

```
src/
├── app/
│   ├── api/
│   │   └── contact/route.ts    ← Backend: handles form submissions + email
│   ├── globals.css             ← All styles and color theme
│   ├── layout.tsx              ← Root layout
│   └── page.tsx                ← Main page (assembles all sections)
├── components/
│   ├── portfolio/
│   │   ├── Navbar.tsx          ← Glassmorphic navigation bar
│   │   ├── Hero.tsx            ← Hero section with typewriter
│   │   ├── Skills.tsx          ← Skills with animated meters
│   │   ├── Projects.tsx        ← Project cards with filters
│   │   ├── Contact.tsx         ← Contact form (sends to API)
│   │   ├── Footer.tsx          ← Footer with links
│   │   ├── SectionWrapper.tsx  ← Scroll animation wrapper
│   │   └── ThemeProvider.tsx   ← Dark/light mode
│   └── ui/                     ← shadcn/ui components
├── hooks/                      ← Custom React hooks
└── lib/
    ├── db.ts                   ← Prisma database client
    └── utils.ts                ← Utility functions
prisma/
└── schema.prisma               ← Database schema
public/
├── profile.jpg                 ← Your profile photo
└── resume-yohannes-gebre.pdf   ← Your resume PDF
```

---

## ❓ Troubleshooting

**"npm install" fails:**
- Make sure you have Node.js 18+ installed (`node -v`)
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again

**"npx prisma db push" fails:**
- Make sure you created the `.env` file from `.env.example`
- Make sure the `db` folder exists (create it: `mkdir db`)

**Port 3000 already in use:**
- Another program is using port 3000. Stop it, or edit `package.json` to use a different port:
  Change `"dev": "next dev -p 3000"` to `"dev": "next dev -p 3001"`

**Contact form shows error:**
- Open browser DevTools (F12) → Console tab to see the error
- Make sure the dev server is running
- Check that `db/` folder and database file exist

**Email not arriving:**
- Verify your `.env` has the correct `RESEND_API_KEY` (starts with `re_`)
- Restart the dev server after changing `.env`
- Check Resend dashboard: https://resend.com/emails to see if emails were sent
- Check your Spam/Junk folder
- Make sure your Resend account email is verified