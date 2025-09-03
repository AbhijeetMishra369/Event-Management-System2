Event Management System (EventX)
================================

A professional, full-stack event management platform for organizers and attendees.

- Organizer: create events, configure tickets, monitor sales, export attendees, validate QR tickets
- Attendee: discover events, purchase tickets, receive email confirmation with QR codes, view My Tickets

Tech Stack
----------
- Frontend: React + Vite + TypeScript, MUI, React Router, Axios, Recharts, QR Scanner
- Backend: Spring Boot, Maven, H2 in-memory DB, JPA, Validation, Security, Mail, Lombok

Monorepo Structure
------------------
- `frontend/` — React app
- `backend/` — Spring Boot API (to be generated)

Getting Started
---------------

Prerequisites
-------------
- Node.js 18+ and npm
- Java 17+ (for backend once generated)

Frontend (now)
--------------
```bash
cd frontend
npm install
npm run dev
```
- App runs at http://localhost:5173

Available demo pages:
- Discover: `/`
- Event detail: `/events/:eventId`
- Checkout: `/checkout/:eventId?type=ga`
- My Tickets: `/my-tickets`
- Organizer Dashboard: `/organizer/dashboard`
- Create Event: `/organizer/create`
- Sales & Attendees: `/organizer/sales/:eventId`
- Validate Ticket: `/organizer/validate`

Production build
----------------
```bash
cd frontend
npm run build
npm run preview
```

Backend (coming next)
---------------------
We will scaffold a Spring Boot project with:
- Entities: User, Event, TicketType, Order, Ticket
- APIs: Events CRUD, discovery, checkout/purchase (mock Razorpay), order details, QR generation & validation, dashboard metrics, attendees CSV
- H2 console, data seeding, email (console transport)

Run (after scaffolding):
```bash
cd backend
./mvnw spring-boot:run
```

Roadmap
-------
- Connect frontend to backend APIs
- Replace mocks with live data
- Add authentication (Organizer vs Attendee roles)
- Add rate limiting and validation hardening

Notes
-----
- Frontend currently uses mock data to showcase the full UX until the backend is ready.
