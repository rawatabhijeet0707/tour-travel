# Admin Panel for Tour & Travel Platform

This is a production-ready, React-based Admin Panel built with Vite, Tailwind CSS, and Recharts.

## Features

- **Secure Authentication**: JWT-based authentication system with protected routes and state management.
- **Modern Dashboard**: A clean, responsive dashboard utilizing `recharts` for visualizing revenue and booking trends.
- **Scalable Architecture**: A highly reusable `CrudModule` powers all 21 administrative sections, making it trivial to add new entities.
- **Fully Responsive**: Adapts seamlessly from mobile devices to ultra-wide desktop monitors.

## Modules

The Admin Panel includes full CRUD (Create, Read, Update, Delete) capabilities for the following 21 modules:

1. Tour Packages
2. Categories
3. Destinations
4. Countries
5. States
6. Cities
7. Hotels
8. Hotel Rooms
9. Vehicles
10. Travel Guides
11. Users
12. Bookings
13. Payments
14. Coupons
15. Blogs
16. Gallery
17. Testimonials
18. FAQs
19. Contact Messages
20. Banners
21. Website Settings

## Setup & Running

```bash
cd admin
npm install
npm run dev
```

## Build for Production

```bash
cd admin
npm run build
```

## Tech Stack
- React.js 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React (Icons)
- Recharts (Analytics)
- React Hot Toast (Notifications)
