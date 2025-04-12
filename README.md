# RecycleDev

**RecycleDev** is an AI-powered web platform designed to promote responsible plastic waste management. It empowers users to identify, track, and recycle plastic waste while engaging in community-driven eco-initiatives. From scanning plastics for recyclability to selling waste and learning sustainable practices—RecycleDev is your complete eco-sustainability companion.

---

## Live Website

The project will soon be hosted on **Vercel**, enabling users to access the platform from any browser.

---

## Key Features

### 1. Plastic Detection (AI-based)
- Users can upload a plastic item’s image.
- The AI model instantly classifies it into one of the 7 plastic types (like PET, LDPE, etc.).
- Shows recyclability and reuse options based on plastic type.

### 2. Recycling Center Map
- Displays nearby plastic recycling centers.
- Uses geolocation to find centers by radius, filter by plastic types accepted, and show hours.

### 3. Plastic Waste Marketplace
- A section for users to sell or donate sorted plastic waste.
- Buyers (NGOs, recyclers) can purchase in bulk.
- Includes secure transactions and eco-coupon rewards.

### 4. Community Feed & Blog
- Users post eco-stories, recycling milestones, and progress.
- Blog section with expert-written articles, recycling tips, success stories.

### 5. Eco-Gamification
- Points and badges awarded for actions like scanning plastics, selling waste, completing quizzes.
- Leaderboards for top contributors.
- Challenges like “Zero Plastic Week”, “Scanathon” to engage users.

---

## Tech Stack

**Frontend:**
- Next.js
- React
- Tailwind CSS

**AI Model:**
- TensorFlow/Keras
- Python
- OpenCV for image preprocessing

**Backend & Hosting:**
- Firebase Authentication
- Firebase Firestore (Database)
- Firebase Storage
- Node.js with Express.js (API layer)
- Hosted on Vercel

**Payments:**
- Stripe or Razorpay integration for transactions within the plastic marketplace.

---

## Folder Structure Overview

- `/app` – Contains route-based Next.js pages and layouts
- `/components` – Reusable UI elements like navbar, cards, modals
- `/firebase` – Firebase config and auth services
- `/public` – Static files and assets
- `/styles` – Global and Tailwind configuration
- `/utils` – Helper functions (image compression, map filters, etc.)

---

## Setup Instructions

1. **Clone the Repository:**
   - `git clone https://github.com/Thorfinn05/RecycleDev`
   - `cd RecycleDev`

2. **Install Dependencies:**
   - `npm install`

3. **Configure Firebase:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a project and enable:
     - Firestore
     - Firebase Storage
     - Authentication (Email/Password or Google)
   - Copy your config keys and paste into `.env.local`:

     ```
     NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
     NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
     NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
     NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
     NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
     NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
     ```

4. **Start the Development Server:**
   - `npm run dev`
   - Visit `http://localhost:3000` to use the app

---

## Firebase Error Resolution

If you see errors like:
- `auth/operation-not-allowed`: Go to Firebase → Authentication → Sign-in Method → Enable the chosen sign-in providers.
- `auth/invalid-credential`: Make sure all environment variables are correct and your Firebase project is properly initialized.

---

## Target Audience

- Eco-conscious individuals and families
- Environmental NGOs and recycling startups
- Educational institutions promoting sustainability
- Businesses seeking ethical waste disposal

---

## Revenue Model

- **B2B Partnerships:** Connect users’ collected waste to buyers like recyclers and upcyclers.
- **Eco-Coupon Store:** Users redeem earned points on sustainable products.
- **Ad Placements:** Eco-brands can advertise on the app.
- **Premium Dashboard:** Institutions can access analytics and leaderboards for campaigns.

---

## Future Roadmap

- Integration of AI model API
- Push notifications for recycling reminders
- Multi-language support
- Offline mode for remote areas
- NFT-based reward system for eco-achievements (experimental)

---

## Contributors

Project Lead & Developer: **Rudranil Das**  
Design & AI Research: **Team RecycleDev**

---
