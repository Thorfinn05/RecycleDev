# RecycleDev

**RecycleDev** is an AI-powered web platform designed to tackle plastic waste through identification, recycling, community engagement, and eco-gamification. It helps users scan plastic, find recycling centers, sell waste, and participate in eco-activities.

---

## 🔥 Live Deployment

Hosted on **Vercel** (coming soon).  
Local development runs at:  
[http://localhost:3000](http://localhost:3000)

---

## 🌟 Features

### 📸 Plastic Detection with AI  
- Upload a photo of any plastic item  
- CNN classifies plastic type (PET, HDPE, etc.)  
- Displays recyclability & reuse info

### 🗺️ Recycling Center Locator  
- Shows nearest recycling centers using geolocation  
- Filter by plastic types accepted  
- Displays hours and contact info

### ♻️ Plastic Marketplace  
- Sell sorted plastic waste  
- Earn **eco-coupons** redeemable for recycled goods  
- Secure payment via Stripe/Razorpay

### 🌍 Community Feed & Blog  
- Share posts, recycling achievements  
- Access sustainability tips, quizzes & eco-stories

### 🕹️ Gamified Sustainability  
- Points for every action (scan, sell, post)  
- Weekly challenges & leaderboards

---

## 🛠️ Tech Stack

**Frontend:**  
- Next.js  
- Tailwind CSS  
- React  

**AI Model:**  
- Python  
- TensorFlow / Keras  
- OpenCV (Image preprocessing)

**Backend & Hosting:**  
- Firebase (Auth, Firestore, Storage)  
- Node.js with Express API  
- Hosted on **Vercel**

**Database:**  
- Firebase Firestore  
- MongoDB (for advanced scalability, optional)

**Payment Integration:**  
- Stripe or Razorpay (for eco-coupon marketplace)

---

## 📁 Folder Structure

```
RecycleDev/
│
├── app/              → Next.js route-based pages
├── components/       → UI Components (Navbar, Cards)
├── firebase/         → Firebase config + functions
├── public/           → Static assets
├── styles/           → Tailwind config & globals
├── utils/            → Helper functions
└── README.md
```

---

## 🚀 Getting Started

### 🔧 1. Clone & Install

```bash
git clone https://github.com/Thorfinn05/RecycleDev.git
cd RecycleDev
npm install
```

---

### 🔐 2. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)  
2. Create a new project  
3. Enable **Authentication** (Email/Password)  
4. Enable **Firestore Database**  
5. Enable **Firebase Storage**

Get your Firebase config and create a `.env.local` file:

```bash
touch .env.local
```

Paste this inside:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

---

### ▶️ 3. Start the App

```bash
npm run dev
```

Open browser:  
[http://localhost:3000](http://localhost:3000)

---

## 🧯 Common Firebase Errors & Fixes

**auth/operation-not-allowed**  
> Go to Firebase → Authentication → Sign-in method → Enable Email/Password login

**auth/invalid-credential**  
> Check `.env.local` values. Make sure your Firebase project config is correct.

---

## 👥 Contributors

- **Rudranil Das** — FrontEnd Developer, Database Manager  
- **Aitijhya Roy** — Fullstack Developer, AI Engineer

---

## 📈 Roadmap

- ✅ AI Integration with Backend  
- ✅ Firebase-based Authentication  
- 🔜 Push Notifications for reminders  
- 🔜 Admin Dashboard for institutions  
- 🔜 NFT Rewarding for top recyclers  

---

## 🧪 Environment Variables

All secrets go into `.env.local`:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

---

## 💸 Revenue Model

- ♻️ Partner with recyclers and sell user-submitted waste
- 🛍️ Eco-store with affiliate marketing on recycled goods
- 📢 Ads from green brands
- 📊 Premium dashboards for schools and colleges

---

## 🧾 LICENSE

This project is licensed under **MIT License** – open for collaboration & innovation!

---
