# Digital Twin WhatsApp — AI-Powered CRM for WhatsApp

**Digital Twin WhatsApp** is a self-hostable, AI-powered CRM and digital twin assistant for WhatsApp. Built with **Next.js 16 (App Router)**, **Supabase (Postgres + Realtime + RLS)**, **Google Gemini AI**, and a custom **Node.js WhatsApp backend** using `whatsapp-web.js` (Puppeteer), it provides a shared inbox, contact management, broadcasts, automations, and an AI digital twin that learns your writing style and replies automatically with configurable delay timing.

---

## 📁 Project Structure

```text
Digital-twin-whatsapp/
├── frontend/          # Next.js 16 App Router web application (UI + API routes)
├── backend/           # Node.js WhatsApp service (whatsapp-web.js + Puppeteer + AI handler)
├── supabase/          # Postgres database migrations & RLS policies
├── run.bat            # Windows launcher for starting both frontend and backend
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

Digital Twin WhatsApp cleanly separates the web UI (`frontend/`) from the WhatsApp connectivity layer (`backend/`):

```mermaid
graph TD
    User([CRM User / Agent]) <--> |HTTP/WebSocket| FE[Next.js Frontend - frontend/]
    FE <--> |Queries / Realtime Subscription| DB[(Supabase Postgres)]
    WS[WhatsApp Backend Service - backend/] <--> |Outbound Message Listener| DB
    WS <--> |Puppeteer / Chromium| WA[WhatsApp Web Client]
    Customer([Customer Phone]) <--> |WhatsApp Protocol| WA
```

1. **Frontend (`frontend/`)**: Next.js 16 app that performs data operations on Supabase and subscribes to Supabase Realtime channels for live inbox and dashboard updates.
2. **Database (`supabase/`)**: Supabase Postgres with Row-Level Security (RLS) policies on every table (`auth.uid() = user_id`).
3. **Backend (`backend/`)**: Node.js service connecting to WhatsApp Web via Puppeteer:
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

### 1. Configure Environment (`frontend/.env.local`)
Copy `frontend/.env.local.example` to `frontend/.env.local` and fill in your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
DB_PASSWORD=your-database-password
```

### 2. Install Dependencies
Install **Frontend** dependencies:
```bash
cd frontend
npm install
```
Install **Backend** dependencies:
```bash
cd backend
npm install
```

### 3. Run the Application
You can launch both services at once on Windows using `run.bat`, or run them manually in two terminals:

**Terminal 1 — Frontend (Next.js):**
```bash
cd frontend
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Terminal 2 — Backend (WhatsApp Service):**
```bash
cd backend
node index.js
```
The backend service will boot, authenticate using saved session keys, or generate a QR code in the **Settings** page of Digital Twin WhatsApp.

---

## 🔄 Core Data Flows

### Inbound Message Flow
1. **Receive**: Message is received by `whatsapp-web.js` in `backend/index.js`.
2. **Normalize**: The sender's JID is parsed and normalized (e.g. `@lid` -> `@c.us`).
3. **Database Write**: The backend writes or updates `contacts`, `conversations`, and `messages` in Supabase.
4. **UI Update**: Supabase Realtime pushes the update to `frontend/` immediately.
5. **AI & Automations**: Triggers configured automation rules or generates an AI Digital Twin reply (respecting `reply_delay_seconds`).

### Outbound Message Flow
1. **Insert**: The agent sends a message in `frontend/`, inserting a row with status `sending`.
2. **Catch**: `backend/index.js` catches the new row via Supabase Realtime.
3. **Send**: The backend calls `client.sendMessage(...)`.
4. **Confirm**: Row status is updated to `sent` with the WhatsApp `message_id`.

---

## 🧹 Maintenance & Troubleshooting

### Clearing Session Locks (Windows)
If you restart the WhatsApp backend and it gets stuck after `Client authenticated` without reaching `Client is ready`, an orphaned Chrome process may be holding a file lock on the session cache:
```powershell
Get-CimInstance Win32_Process -Filter "Name = 'chrome.exe'" | Where-Object { $_.CommandLine -like "*backend*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
```

### Full Cache Reset
If the session becomes corrupted or WhatsApp logs you out:
1. Disconnect the account in the **Settings** page.
2. Delete the temporary authentication cache directories:
   * `backend/.wwebjs_auth`
   * `backend/.wwebjs_cache`
3. Restart `node index.js` inside `backend/` and scan the new QR code.
