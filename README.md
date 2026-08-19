# 🚀 Evently - Event Management & Digital Ticketing Platform

> **Create Moments. Manage Events. Make Memories.**  
> A modern, commercial-grade, full-stack Event Management System built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, **Lucide Icons**, **Recharts**, and **QRCode.react**.

🌐 **Live Demo**: [https://event-management-system-seven-ruddy.vercel.app](https://event-management-system-seven-ruddy.vercel.app)

---

## ✨ Features Highlight

### 🎨 1. Modern SaaS UI & Aesthetic System
- **Dark + Light Theme**: Seamless single-click theme switcher with smooth glassmorphism transitions.
- **Responsive Design**: Tailored for mobile devices, tablets, and wide desktop screens.
- **Interactive Header Role Switcher**: Quick role switcher pill (Attendee, Organizer, Admin) in the top navbar for easy testing of all role-based portals without logging out.

### 🎟️ 2. Attendee Workflows & Ticket Booking
- **Event Catalog & Filtering**: Search events by keyword, location, date, price slider, and category tags.
- **Interactive Booking Wizard**: Select ticket tiers (VIP, General, Early Bird), select quantity, enter attendee info, simulate payment with celebratory confetti animation.
- **Digital Passes with Scannable QR Codes**: Printable digital passes with dynamic QR code generation (`QRCodeSVG`), barcode, seat details, and venue address.
- **Ticket Wallet & Profile**: View upcoming & past bookings, download digital QR tickets, or cancel bookings.

### 📊 3. Event Organizer Portal (`/organizer`)
- **Dashboard Overview**: Track gross ticket revenue, tickets sold, venue check-ins, and active managed events.
- **Event Creator Wizard (`/create-event`)**: Multi-step event creation form with image preview, date/time pickers, capacity limit, and custom ticket tiers.
- **Attendee Check-In Scanner Modal**: Scan or search attendee booking IDs at the door to mark them checked-in live.
- **CSV Roster Export**: Download attendee lists as `.csv` spreadsheets.
- **Recharts Data Analytics**: Interactive charts for daily sales and revenue breakdown.

### 🛡️ 4. Super Admin Control Center (`/admin`)
- **Platform Control Panel**: Overview of platform-wide transaction volume, total users, and system metrics.
- **User Management**: Search user accounts, switch roles (Attendee, Organizer, Admin), and activate or suspend accounts.
- **Event Moderation**: Feature top events on the homepage carousel or remove non-compliant listings.
- **Route Protection**: Role-based access control (RBAC) layout guards protecting `/admin/*` and `/organizer/*`.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router with `src/app` architecture)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4, Glassmorphism utilities, CSS Grid & Flexbox
- **Icons**: `lucide-react`
- **Charts**: `recharts`
- **QR Code Engine**: `qrcode.react`
- **Celebration Effects**: `canvas-confetti`
- **Deployment**: [Vercel](https://vercel.com)

---

## ⚡ Quick Start (Local Development)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/event-management-system.git
cd event-management-system
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start local development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Production Build
```bash
npm run build
```

---

## 📄 License
This project is licensed under the MIT License.
