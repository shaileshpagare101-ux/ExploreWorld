# ExploreWorld Travels™ - Premium Interactive Website

A modern, responsive, and interactive website built for **ExploreWorld Travels** (Nashik, Maharashtra, India) using **React 19** and **Vue.js 3** with **Tailwind CSS**, **Lucide Icons**, and **Vite**.

Designed with reference to the luxury travel landing page design layout, featuring rich interactivity, real-time reactive package calculations, booking modals, currency converters, and direct WhatsApp integrations.

---

## 🏢 Business Overview

- **Business Name**: ExploreWorld Travels
- **Location**: Nashik, Maharashtra, India
- **Office Address**: Plot No. 42, College Road, Near City Centre Mall, Nashik, Maharashtra 422005
- **Phone Number**: `+91 98765 43210`
- **Email**: `exploreworldtravels@gmail.com`
- **WhatsApp Support**: `+91 98765 43210`
- **Working Hours**: Monday – Sunday: 8:00 AM – 10:00 PM IST

---

## 🌟 10 Core Services Implemented

1. **Domestic Tour Packages** – Explore popular destinations across India (Kashmir, Goa, Kerala, Rajasthan, Himachal, Golden Triangle).
2. **International Tour Packages** – Dubai, Bali, Thailand, Singapore, Maldives, Europe, Vietnam with full visa assistance.
3. **Hotel Booking** – 4-star, 5-star, boutique resorts, and homestays at wholesale rates.
4. **Flight Booking** – Domestic & international airline reservations with instant WhatsApp e-tickets.
5. **Bus & Train Booking** – Authorized IRCTC booking guidance & luxury AC multi-axle sleeper Volvo coaches.
6. **Car & Taxi Rental** – Dedicated Nashik-to-Mumbai T2 Airport cabs, Pune transfers, and local Trimbakeshwar/Sula cabs.
7. **Family Vacation Packages** – Specially tailored packages with child-friendly itineraries and private transport.
8. **Honeymoon Packages** – Romantic couple packages with candlelight dinners, flower beds, and private pool villas.
9. **Adventure Tours** – Trekking in Sahyadri (Harihar Fort, Kalsubai Peak, Sandhan Valley), camping, and river rafting.
10. **Customized Tour Packages** – 100% personalized itineraries according to customer preferences and budgets.

---

## 🎨 Design Layout (Reference Image Replication)

- **Header / Navigation**:
  - Logo `Travel™` (with sleek compass icon).
  - Navigation links: `HOME`, `SERVICES`, `PACKAGE`, `STAYS`, `DEALS`, `CUSTOM PLANNER`, `NASHIK HUB`, `CONTACT`.
  - Currency toggle (₹ INR / $ USD).
  - Quick phone & WhatsApp triggers.
  - `LOG IN` and pill `SIGN UP` buttons opening the Auth Modal.
  - Fully responsive mobile drawer.

- **Hero Section**:
  - Lush mountain river valley background matching reference.
  - Heading: *"Discover the World, One Trip at a Time"*.
  - Subtitle: *"A Place Where Natural and Adventure Unite"*.
  - Pill CTA: *"Book Now ->"*.
  - Frosted glass stats bar: **12M+** Total Customers, **08+** Years Experience, **18K+** Total Destinations, **4.9 ★** Average Rating.

- **"GoTogether" Multi-Service Booking Bar**:
  - Category mode pills: Car/Taxi, Bus, Train, Flight, Hotel, Tours.
  - Live filters: 📅 Date, 📍 From (Nashik, Mumbai, Pune...), 📍 To, 👥 Travelers, and Dark Pill **Search** button with instant feedback.

- **"Most Popular Destination" Section**:
  - Exact 5-card layout from reference:
    1. **Sea Beach View** (Goa & Andaman Pristine Coastline) - Featured Wide Card.
    2. **Burj Khalifa View** (Dubai Skyline & Desert Safari) - Featured Tall Card.
    3. **Tajmahal View** (Agra Royal Heritage) - Bottom Card 1.
    4. **China Wall View** (Great Wall of Wonders) - Bottom Card 2.
    5. **Coliseum Italia View** (Rome & Classical Europe) - Bottom Card 3.
    6. **Nashik Vineyard & Sahyadri View** (Local Maharashtra Pride Card).

- **"Find and Book Your Perfect Stay Easily" Section**:
  - 3-card carousel matching reference with `< >` controls:
    - *Grand Sultan Grand Resort* (Bali, Indonesia) - $120 / ₹9,999.
    - *Grand Sultan Luxury Suite* (Lombok, Indonesia) - $120 / ₹9,999.
    - *Grand Sultan Royal Villa* (Ubud, Indonesia) - $120 / ₹9,999.
    - *The Gateway Hotel Ambad* (Nashik, Maharashtra).
    - *Sun Siyam Water Villa* (Maldives).

- **"Grab the Best Deals for Your Next Trip" Section**:
  - Special discount cards matching reference badges:
    - **20% OFF** - Sea Beach View.
    - **34% OFF** - Burj Khalifa View.
    - **25% OFF** - Kashmir Paradise.
    - **30% OFF** - Nashik Vineyard Weekend Special.

- **Interactive Vue.js 3 Custom Tour Package Architect**:
  - Reactive package estimator built in **Vue 3 (`CustomPackageBuilder.vue`)** and mounted inside the React architecture!
  - Reactive sliders for days, adult/child counters, hotel star classes, transport modes, and add-on toggles with live price calculation in ₹ / $.
  - 1-click **"Send Quote to WhatsApp (+91 98765 43210)"** pre-filled exporter!

- **Nashik Hub & Local Pride Section**:
  - Highlights Wine Capital tours (Sula, York, Soma), Holy Trimbakeshwar Jyotirlinga, Sahyadri treks, and 24/7 Mumbai/Pune Airport Taxi transfers.

- **Client Testimonials**:
  - 3-card testimonials matching reference (Alex Rayhan, Mia Thompson, Sam Carter) with ratings and verified badges.

- **Interactive Modals & Integrations**:
  - **Booking Modal**: Pre-fills with selected service/destination, date, travelers, saves directly to Supabase `bookings`, and triggers celebratory confetti 🎉 with reference booking code.
  - **Direct WhatsApp Desk**: Floating bottom-right pulsating button linking directly to `+91 98765 43210`.
  - **Auth Modal**: Connected to Supabase Auth (`signInWithPassword` / `signUp`) synced with `traveler_profiles`.
  - **Contact & Inquiry Form**: Saves directly to Supabase `inquiries` with input validation, loading state, and FAQ accordion.

---

## 🗄️ Supabase Backend Setup

Connected to Supabase project **ExploreWorld Travels** (`yaeluhkafzgjrsrhddub`, region `ap-south-1` Mumbai):

- **Database Tables (with Row Level Security enabled)**:
  - `public.inquiries` – Contact form inquiries (`name`, `phone`, `email`, `service`, `travel_date`, `message`, `source`, `status`).
  - `public.bookings` – Reservation requests (`booking_ref`, `service_name`, `category`, `destination`, `duration`, `estimated_price`, `customer_name`, `phone`, `email`, `preferred_date`, `travelers`, `notes`, `package_details`, `status`).
  - `public.custom_package_quotes` – Custom itineraries built in the Vue.js 3 Package Architect (`destination_zone`, `days`, `adults`, `children`, `hotel_tier`, `transport_mode`, `addons`, `currency`, `estimated_price`, `action_type`).
  - `public.search_inquiries` – Searches logged from the **GoTogether** multi-service search bar (`service_type`, `travel_date`, `origin`, `destination`, `travelers`).
  - `public.traveler_profiles` – Club member profiles automatically created via Postgres trigger (`handle_new_traveler`) on user signup.
- **Environment Config**: Configured in `.env` (`VITE_SUPABASE_URL` & `VITE_SUPABASE_PUBLISHABLE_KEY`) and consumed via `src/lib/supabaseClient.js`.

---

## 🚀 How to Run the Website

### Option 1: Quick Double-Click (Windows)
Double-click `start_website.bat` in the project root to start the dev server, or `preview_website.bat` to preview the production build.

### Option 2: Command Line
```bash
# Navigate to project folder
cd exploreworld-travels

# Start local development server
npm run dev
# -> Opens http://localhost:3000

# Build for production
npm run build

# Preview production build
npm run preview
# -> Opens http://localhost:4173
```
