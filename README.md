# 🎭 Artist Discovery & Booking

A responsive web application that allows users to discover artists, view their profiles, estimate booking prices, and complete a multi-step booking flow. Users can also manage their bookings through a dedicated dashboard.

## 🚀 Live Demo

https://artist-booking-app-chi.vercel.app/

## 📂 GitHub Repository

Add your GitHub repository link here.

https://github.com/AK-Baghel/Artist-Booking-App

# Features

## Artist Listing

- Browse 35 artists
- Search by artist name or category
- Filter by city, category and price
- Sort by price and rating
- Pagination
- Empty state when no results are found

## Artist Details

- Artist gallery
- Artist bio
- Reviews & ratings
- Sample videos
- Availability calendar
- Dynamic price estimator
- Book Now CTA

## Booking Flow

### Step 1

- Event date
- Event type
- City
- Audience size

### Step 2

- Contact details
- Email validation
- Phone validation

### Step 3

- Booking review
- Price summary
- Fake API request
- Loading state
- Error state
- Retry option
- Success state

## My Bookings Dashboard

- View all bookings
- Edit booking date
- Cancel booking
- Booking status
- Double-booking prevention
- LocalStorage persistence

---

# Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- React Hook Form
- React Day Picker
- React Hot Toast

---

# State Management

The application uses React's built-in `useState` and `useEffect`.

Since the project is relatively small and there is no complex shared global state, introducing Redux or Zustand would add unnecessary complexity.

---

# Mock Data

Artist information is stored in a local JSON file.

Bookings are stored in LocalStorage to simulate backend persistence.

---

# Pricing Logic

The application calculates the estimated booking price using:

- Artist base price
- Selected event type

### Event Type Multipliers

| Event | Multiplier |
|--------|-----------:|
| Wedding | 1.5x |
| Corporate | 1.3x |
| College Fest | 1.2x |
| Birthday | 1.1x |
| Private Party | 1.15x |

---

# Availability Model

Each artist contains predefined booked dates.

When a booking is confirmed:

- The selected date is immediately stored in LocalStorage.
- The availability calendar updates without requiring a page refresh.
- Double booking is prevented.

If a booking date is edited or cancelled, the calendar updates automatically.

---

# Assumptions & Design Decisions

Some requirements intentionally left implementation details open. The following decisions were made:

- Local JSON is used instead of a backend.
- LocalStorage is used to persist bookings.
- Fake asynchronous API calls simulate real network requests.
- Booking status is initially set to **Pending**.
- Artist availability is maintained by combining predefined booked dates with LocalStorage bookings.
- Pagination was chosen instead of infinite scrolling for a simpler browsing experience.

---

# Folder Structure

```
src
 ├── components
 ├── pages
 ├── services
 ├── routes
 ├── types
 ├── data
 └── assets
```

---

# Installation

Clone the repository.

```bash
git clone <repository-url>
```

Install dependencies.

```bash
npm install
```

Run development server.

```bash
npm run dev
```

Open:

```
http://localhost:5173
```

---

# Build

```bash
npm run build
```

Preview production build.

```bash
npm run preview
```

---

# Author

Ankit Baghel

Frontend Developer