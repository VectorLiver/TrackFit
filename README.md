# 🥗 TrackFit: The AI-First Calorie Companion

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-emerald?style=flat-square&logo=supabase)](https://supabase.com/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-2.5_Flash-blue?style=flat-square&logo=google-gemini)](https://ai.google.dev/)
[![Vercel](https://img.shields.io/badge/Vercel-Deployed-black?style=flat-square&logo=vercel)](https://vercel.com/)

**TrackFit** is a full-stack, automated nutrition tracker designed to solve the biggest problem in fitness: **manual data entry friction.** By leveraging Google Gemini's multimodal capabilities and a robust Next.js architecture, TrackFit transforms a 5-minute logging chore into a 5-second snap.

---

## 🌟 Why TrackFit?
Traditional fitness apps require tedious searching and manual weighing. TrackFit removes these barriers through three core **"Friction Killers"**:

### 📸 **AI Food Vision**
Powered by **Google Gemini 2.5 Flash**, users can snap or upload a photo of their meal. The AI identifies ingredients, estimates portion sizes, and returns structured nutritional data instantly.

### 🎙️ **Natural Language Logging**
Integrated with the **Web Speech API**, the app allows for hands-free logging—simply speak what you ate (e.g., *"two boiled eggs and a bowl of poha"*) to see it logged.

### 🍳 **Smart Recipe Engine**
A dynamic database that scales to over **500+ meals**. It intelligently filters suggestions based on your remaining daily calorie budget to prevent overeating.

---

## 🏗️ Technical Architecture
TrackFit is built on a modern, serverless stack designed for speed, scalability, and security.



| Component | Technology | Description |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15** | App Router architecture for high-performance rendering. |
| **Styling** | **Tailwind CSS** | Responsive design with a native Dark/Light mode system. |
| **Backend/Auth** | **Supabase** | PostgreSQL database with **Row Level Security (RLS)**. |
| **AI Engine** | **Google Gemini** | Multimodal image analysis and NLP. |
| **Nutrition Data**| **CalorieNinjas**| Verified data for micro and macronutrient breakdowns. |
| **Visualization** | **Recharts** | Responsive weight projection and intake graphs. |

---

## 🚀 Key Functionalities

### **1. Intelligent Dashboards**
* **Dynamic Goals:** Automatically calculates **BMR** and **TDEE** based on age, height, activity level, and goals (Bulking, Cutting, or Maintenance).
* **Macro Breakdown:** Real-time tracking of Protein, Carbs, Fats, Fiber, and Sodium.

### **2. Frictionless Utilities**
* **Copy Yesterday:** One-click meal duplication for those with consistent meal plans.
* **Water Tracker:** Quick-access hydration logging with automated volume calculation.
* **Weight Projection:** Historical data visualization to track progress over **5D, 1M, and 1Y** periods.

---

## 🛠️ Local Setup

### **1. Clone & Install**
```bash
git clone [https://github.com/VectorLiver/trackfit.git](https://github.com/VectorLiver/trackfit.git)
cd trackfit
npm install
