# Digital Twin WhatsApp — AI-Powered CRM for WhatsApp

**Digital Twin WhatsApp** is a self-hostable, AI-powered CRM and digital twin assistant for WhatsApp. Built with **Next.js 16 (App Router + API Routes)**, **Supabase (Postgres + Realtime + RLS)**, **Google Gemini AI**, and a **Node.js WhatsApp worker** (`whatsapp-service/`) using `whatsapp-web.js` (Puppeteer), it provides a shared inbox, contact management, broadcasts, automations, and an AI digital twin that learns your writing style and replies automatically with configurable delay timing.

---

## 📁 Project Structure

```text
Digital-twin-whatsapp/
├── src/                   # Next.js 16 App Router (UI pages + built-in /api/* backend routes)
├── public/                # Static assets
├── whatsapp-service/      # Persistent WhatsApp Web (Puppeteer) worker + AI reply listener
├── supabase/              # Postgres database migrations & RLS policies
├── package.json           # Next.js dependencies & scripts
├── run.bat                # Windows launcher for starting Next.js + WhatsApp service
└── README.md
```

---

## 🌟 Key Features

* 📥 **Shared Team Inbox**: Manage WhatsApp conversations in real time with read receipts, text/media messages, conversation statuses (`open`, `pending`, `closed`), and internal contact notes.
* 🤖 **AI Digital Twin & Reply Delay**: Powered by Google Gemini. Learns your personality/tone, drafts or auto-sends replies, and lets you configure reply delay timing (`Instant`, `10s`, `30s`, `1m`, `3m`, or custom seconds) in **AI Settings**.
* 👥 **Contact Management**: Stores customer metadata, tags, and custom fields. Automatically normalizes JIDs and filters out invalid LID/number-only placeholders.
* 📢 **Broadcasts**: Draft templates with dynamic user parameters and send broadcast campaigns.
* ⚡ **No-Code Automation Engine**: Build rules triggered by inbound events (e.g. keywords, new contact creation, first message) to auto-assign, send replies, or trigger webhooks.
* 📈 **Real-Time Dashboard**: Monitor response times, active threads, and daily activity feeds.

---

## 🏗️ System Architecture

Digital Twin WhatsApp uses Next.js for both the web UI and REST API routes (`src/app/api/`), paired with a persistent Puppeteer worker (`whatsapp-service/`) for the live WhatsApp Web connection:

```mermaid
graph TD
    User([CRM User / Agent]) <--> |HTTP/WebSocket| FE[Next.js App + API Routes]
    FE <--> |Queries / Realtime Subscription| DB[(Supabase Postgres)]
    WS[WhatsApp Service - whatsapp-service/] <--> |Outbound Message Listener| DB
    WS <--> |Puppeteer / Chromium| WA[WhatsApp Web Client]
    Customer([Customer Phone]) <--> |WhatsApp Protocol| WA
```

1. **Next.js App (`src/`)**: Handles the UI and built-in backend API routes (`/api/ai/*`, `/api/automations/*`, `/api/whatsapp/*`), and subscribes to Supabase Realtime for live inbox and dashboard updates.
2. **Database (`supabase/`)**: Supabase Postgres with Row-Level Security (RLS) policies on every table (`auth.uid() = user_id`).
3. **WhatsApp Worker (`whatsapp-service/`)**: Long-running Node.js process connecting to WhatsApp Web via Puppeteer:
   * **Inbound**: Listens for incoming messages, resolves contact profiles, normalizes JIDs, writes records to Supabase, triggers automations, and generates AI Digital Twin replies.
   * **Outbound**: Subscribes to the `messages` table and sends pending outbound messages immediately.

---

## 📦 Database Schema Quick Reference

All Postgres tables and security policies are declared in `supabase/migrations/`:

| Table Name | Description | Key Columns |
| :--- | :--- | :--- |
| `profiles` | CRM User profile | `id` (references `auth.users`), `name`, `email` |
| `whatsapp_config` | WhatsApp session state | `user_id`, `status` (`connected`, `qr_ready`, etc.), `qr_code` (base64) |
| `contacts` | Customer information | `id`, `user_id`, `phone` (normalized JID), `name` |
| `conversations` | Discussion threads | `id`, `contact_id`, `status` (`open`, `pending`, `closed`), `last_message_text` |
| `messages` | Chat history | `id`, `conversation_id`, `sender_type` (`customer`, `agent`, `bot`), `status` |
| `ai_settings` | AI Digital Twin config | `user_id`, `gemini_api_key`, `auto_reply_mode`, `reply_delay_seconds` |
| `automations` | Workflow rules | `id`, `name`, `trigger_type` |

---

## 🚀 Quick Start (Local Setup)

### 1. Configure Environment (`.env.local`)
Copy `.env.local.example` to `.env.local` in the root directory and fill in your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
DB_PASSWORD=your-database-password
```

### 2. Install Dependencies
In the root directory:
```bash
npm install
```
In `whatsapp-service/`:
```bash
cd whatsapp-service
npm install
```

### 3. Run the Application
You can launch both services at once on Windows using `run.bat`, or run them manually in two terminals:

**Terminal 1 — Next.js App (Frontend + API Routes):**
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Terminal 2 — WhatsApp Worker:**
```bash
cd whatsapp-service
node index.js
```
The service will boot, authenticate using saved session keys, or generate a QR code in the **Settings** page of Digital Twin WhatsApp.

---

## 🔄 Core Data Flows

### Inbound Message Flow
1. **Receive**: Message is received by `whatsapp-web.js` in `whatsapp-service/index.js`.
2. **Normalize**: The sender's JID is parsed and normalized (e.g. `@lid` -> `@c.us`).
3. **Database Write**: The worker writes or updates `contacts`, `conversations`, and `messages` in Supabase.
4. **UI Update**: Supabase Realtime pushes the update to the Next.js UI immediately.
5. **AI & Automations**: Triggers configured automation rules or generates an AI Digital Twin reply (respecting `reply_delay_seconds`).

### Outbound Message Flow
1. **Insert**: The agent sends a message in the UI, inserting a row with status `sending`.
2. **Catch**: `whatsapp-service/index.js` catches the new row via Supabase Realtime.
3. **Send**: The worker calls `client.sendMessage(...)`.
4. **Confirm**: Row status is updated to `sent` with the WhatsApp `message_id`.

---

## 🧹 Maintenance & Troubleshooting

### Clearing Session Locks (Windows)
If you restart the WhatsApp service and it gets stuck after `Client authenticated` without reaching `Client is ready`, an orphaned Chrome process may be holding a file lock on the session cache:
```powershell
Get-CimInstance Win32_Process -Filter "Name = 'chrome.exe'" | Where-Object { $_.CommandLine -like "*whatsapp-service*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
```

### Full Cache Reset
If the session becomes corrupted or WhatsApp logs you out:
1. Disconnect the account in the **Settings** page.
2. Delete the temporary authentication cache directories:
   * `whatsapp-service/.wwebjs_auth`
   * `whatsapp-service/.wwebjs_cache`
3. Restart `node index.js` inside `whatsapp-service/` and scan the new QR code.
