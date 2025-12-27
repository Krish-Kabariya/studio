Here is a **clean, professional GitHub README** for your project — with **NO mention of any AI tools** 👇
You can copy-paste this directly into your repository.

---

# ⚙️ GearGuard – Smart Equipment Maintenance Tracker

GearGuard is a modern web-based equipment maintenance management system designed to help industries track machines, schedule maintenance, manage technicians, and visualize repair workflows through a Kanban board and calendar system.

This project is optimized for hackathons, startups, and small industrial teams that need a fast, reliable, and visually clear maintenance tracker.

---

## 🚀 Features

### 🔧 Equipment Management

* Add and manage all machines and assets
* Track serial numbers, warranty, location, team & technician
* Auto update equipment health and maintenance status
* Scrap marking for unusable equipment

### 🧾 Maintenance Ticket System

* Create maintenance tickets for any equipment
* Status workflow:

  * **New**
  * **Active**
  * **In Progress**
  * **Completed**
  * **Scrap**
* Auto sync between Kanban board, dashboard, and equipment section

### 📊 Kanban Workflow Board

* Drag & drop tickets between stages
* Status updates sync instantly
* Scrap stage automatically marks equipment unusable

### 📆 Maintenance Calendar

* Shows scheduled maintenance tickets
* Syncs live with dashboard and equipment data

### 👨‍🔧 Technician & Team Management

* Track assigned work
* Filter tickets by team and technician
* Team-based ticket visibility

### 🔐 Authentication & Security

* Secure login & signup
* Only authorized users can access data

### ⚡ Real-Time Data Sync

* All data is stored in Firestore
* Changes reflect instantly without page refresh

---

## 🏗 Tech Stack

| Layer    | Technology              |
| -------- | ----------------------- |
| Frontend | Next.js, TypeScript     |
| UI       | Tailwind CSS            |
| Backend  | Firebase Firestore      |
| Auth     | Firebase Authentication |
| Hosting  | Firebase Hosting        |

---

## 📂 Firestore Collections

| Collection    | Purpose                    |
| ------------- | -------------------------- |
| equipment     | Stores all machines/assets |
| tickets       | Stores maintenance tickets |
| teams         | Maintenance teams          |
| technicians   | Technicians list           |
| notifications | Alerts & reminders         |
| auditLogs     | Activity tracking          |

---

## 🔄 Ticket Lifecycle

1. Create ticket
2. Ticket appears instantly in dashboard, Kanban & equipment history
3. Drag between stages
4. Scrap stage auto disables equipment
5. All changes sync live

---
