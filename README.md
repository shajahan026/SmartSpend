SmartSpend — Simplest Shared Expense App (WIP)

SmartSpend is my personal project to rethink how people split expenses.
Not as another “finance tool”…
Not as a complicated Splitwise clone…
But as a tiny, friendly, easy-as-possible app that even a 15-year-old (or a confused roommate) can understand without tutorials.

My goal is simple:

Money matters shouldn't feel like math homework.

SmartSpend focuses on clarity, minimum steps, and zero financial jargon.
If you can understand “You owe Alex €6”, you can use this app.

**🌟 Why I’m Building This**

I’ve used Splitwise for years. It's powerful, but honestly:

too many screens

too many buttons

too many decisions

and people still say “Bro, how much do I owe?” after every trip

SmartSpend exists because I believe bill splitting should feel like chatting, not accounting.

This project is my attempt to build a clear, kind, and human-first alternative.

**🚀 Project Vision**

A small app where anyone can:

Create a group (roommates, friends, family)

Add a bill in seconds (title + amount + who was involved)

Auto-split fairly or adjust manually

See a clean summary of “who owes whom”

Settle balances with one tap

Understand everything instantly

And all of this without confusing tables, complex language, or hidden menus.

The design rule is:

If a kid can’t understand the screen in 5 seconds, it’s too complex.

**🧩 Current Status**

This project is being built in phases.
Progress is intentional, slow, and structured — I’m learning and building at the same time.

✔ Completed

Backend foundation (.NET 9)

SQL Server (Docker) setup

EF Core migrations

Basic expense model

React frontend with initial API connection

**🔄 In Progress**

Phase 1 — Group + Bills + Splits backend

⏳ Upcoming

Full settlement engine

UI redesign for simplicity

Group dashboard

Friendly visual balances

Add bill flow (2–3 taps only)

🏗 Tech Stack

Backend

.NET 9 (Web API)

Entity Framework Core 9

SQL Server (Docker)

Clean REST API architecture

Frontend

React (CRA)

Axios

Minimalistic, future-friendly UI structure

Dev Environment

macOS Intel (VS Code)

Docker Desktop

Node + npm

**🗂 Project Folder Structure (WIP)**
smartspend/
├── backend/
│   └── SmartSpend.Api/
│       ├── Controllers/
│       ├── Models/
│       ├── Data/
│       ├── Program.cs
│       ├── appsettings.json
│       └── SmartSpend.Api.csproj
└── smartspend-ui/
    ├── src/
    │   ├── api/
    │   ├── pages/
    │   ├── components/
    │   └── App.js
    └── package.json

**🎯 Core Features (Planned)**
1. Groups

Simple spaces for families, friends, roommates, or trips.

2. Bills

Add a bill in one go:

“Pizza €30 with John & Me”

Auto-detect split

Auto-assign payer

No extra steps

3. Splits

Equal split

Custom split (drag or type)

Clear preview text for users

4. Balances

Displayed as:

You owe Sarah €6
Michael owes you €9

No math, just clarity.

5. Settlements

Smart suggestions minimizing the number of payments.

6. Kid-Friendly Mode

Bigger UI
Emojis
Simple colors
Zero finance terminology

**🧠 Why This Matters**

Money is emotional.
Friendships get awkward when bills get messy.
Families argue.
Roommates forget.

A tool that makes splitting fair and frictionless can save relationships, not just receipts.

🛠 Local Development
Backend
cd backend/SmartSpend.Api
dotnet run

Frontend
cd smartspend-ui
npm start


Backend defaults to:
http://localhost:5280

Frontend:
http://localhost:3000

**🧪 API Test URLs**

Swagger → http://localhost:5280/swagger

Expenses list → GET /api/expenses

Add expense → POST /api/expenses

(Group/Bill/Split endpoints coming soon…)

**📌 Project Philosophy**

Clarity beats features.

One-tap interactions > long forms.

Plain English > finance terms.

Friendly UI > professional UI.

Small, stable releases > big, unfinished ideas.

**📣 Work Style**

This is a one-person build, part learning journey, part real product attempt.
I work on it 6–8 hours a week, consistently — no rush, no burnout.

**❤️ Contributors**

Just me… for now.
This is my experiment, my training, and my baby project.
