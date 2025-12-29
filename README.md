# Event Creation UI – Frontend Challenge

This project is a frontend implementation of an event creation flow built as part of a technical challenge.

The goal of the challenge was **not** to build a fully featured product, but to demonstrate:

- Sensible frontend architecture
- A mock backend that can be easily replaced by a real one
- Clean separation of concerns
- Good technical and git practices
- Clear communication of trade-offs within a fixed time constraint (5 hours)

---

## 🧠 Scope & Time Constraint

- ⏱️ **Time spent:** ~2.5 hours
- 🎯 **Focus:** architecture, state management, and backend abstraction
- ❌ **Out of scope by design:** authentication, persistence, tests, production hardening

This repository reflects a **deliberately scoped solution** rather than a complete product.

---

## 🧩 Tech Stack

- **React** (Vite)
- **TypeScript**
- **Tailwind CSS**
- **Recoil** for state management
- **Lucide Icons**

---

## 🏗️ Architecture Overview

The application is structured to clearly separate:

- **UI / Components**
- **State management**
- **Backend interaction (mocked)**

The key design goal is that **replacing the mock backend with a real backend should require changing only 1–2 files**, without touching the UI layer.

src/
├─ backend/ # Mock backend layer (replaceable)
│ ├─ types.ts
│ └─ event.service.ts
├─ state/ # Recoil atoms
│ └─ event.atom.ts
├─ hooks/ # Application logic
│ └─ useCreateEvent.ts
└─ App.tsx # UI + form

---

## 🔌 Mock Backend Design

The backend is mocked via a service layer:

```ts
eventService.createEvent(event);
```
