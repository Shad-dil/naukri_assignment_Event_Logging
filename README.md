Secure Test Environment (Frontend MVP)

A browser-based secure assessment environment that enforces restricted actions, monitors candidate behavior, and generates a complete audit trail for employer review.

This project is designed as a frontend-only MVP, focusing on deterrence, transparency, and auditability rather than unrealistic claims of full browser security.

✨ Features
1. Secure Interaction Enforcement

Blocks:

Ctrl / Cmd + C (Copy)

Ctrl / Cmd + V (Paste)

Ctrl / Cmd + X (Cut)

Right-click context menu

Allows:

Normal typing

Cursor movement

Editing inside answer fields

Displays real-time warning toasts on restricted actions

2. Unified Event Logging

All restricted actions are converted into structured audit events

Each event includes:

Event type

Timestamp

Attempt ID

Optional Question ID

Browser metadata

Focus state

3. Offline-Safe Persistence

Events are persisted in localStorage

Page refresh or temporary offline scenarios do not lose data

4. Batched Submission

Events are queued and batch-sent on test submission

Prevents excessive network calls

Produces clean, chronological audit records

5. Best-Effort Immutability

After submission:

Event queue is locked

No new events are accepted client-side

True immutability is enforced server-side (documented limitation)

🧠 Architecture Overview

The system follows an event-driven architecture with strict separation of concerns.

User Action
   ↓
Browser Guard (Keyboard / Context Menu)
   ↓
Event Factory (Unified Schema)
   ↓
Event Queue (In-Memory)
   ↓
Persistent Store (localStorage)
   ↓
Batch Sender (Mock Backend)

🧩 Core Design Principles
1. Separation of Concerns

Guards → detect violations only

Logger → persistence & batching

UI → user feedback

Wrapper → orchestration

No layer directly depends on another’s implementation.

2. Event-First Design

Every significant action is treated as an event, not a UI side-effect.

This allows:

Centralized auditing

Easy extensibility

Backend-friendly data flow

3. Best-Effort Browser Security

Browser environments cannot be fully locked using JavaScript.

This project intentionally focuses on:

Deterrence

Transparent restrictions

Comprehensive logging

Rather than claiming unrealistic “anti-cheat” guarantees.

🛠️ Tech Stack

React / Next.js – component architecture & lifecycle management

TypeScript – type-safe event schemas and guards

Tailwind CSS – layout & responsive styling

shadcn/ui – accessible UI components and toast notifications

localStorage – offline-safe persistence (MVP choice)

📂 Project Structure
src/
├── components/
│   ├── SecureTestWrapper.tsx
│   ├── TestLayout.tsx
│   └── UI sections
│
├── core/
│   ├── enforcement/
│   │   ├── keyboardGuard.ts
│   │   └── contextMenuGuard.ts
│   │
│   ├── events/
│   │   ├── eventTypes.ts
│   │   ├── eventSchema.ts
│   │   └── eventFactory.ts
│   │
│   ├── logger/
│   │   ├── eventQueue.ts
│   │   ├── persistence.ts
│   │   └── batchSender.ts
│
├── hooks/
│   └── useViolationToast.ts

🔐 Restricted Actions Covered
Action	Enforcement	Logged
Copy	✅	✅
Paste	✅	✅
Cut	✅	✅
Right-click	✅	✅
Normal typing	❌	❌
🚫 Known Limitations (Transparent by Design)

DevTools cannot be fully blocked in browsers

OS-level copy tools are outside JavaScript control

Client-side immutability is best-effort only

These constraints are acknowledged intentionally and documented as part of realistic frontend security design.

🔮 Possible Enhancements

Focus / tab-switch detection

Fullscreen enforcement

Hash-chained event immutability

IndexedDB for larger logs

Backend verification & signing

Browser extension / native wrapper for stronger security

🧪 How to Test

Start the test

Try:

Ctrl / Cmd + C

Ctrl / Cmd + V

Right-click

Observe warning toasts

Refresh the page → logs persist

Submit test → events batch-sent and locked

📌 Key Takeaway

This project demonstrates how a secure assessment experience can be built responsibly in a browser environment, prioritizing:

Clean architecture

Event-driven design

Realistic security boundaries

Audit-ready logging
