🥗 TrackFit: The AI-First Calorie Companion
TrackFit is a full-stack, automated nutrition tracker designed to solve the biggest problem in fitness: manual data entry friction. By leveraging Google Gemini's multimodal capabilities and a robust Next.js architecture, TrackFit transforms a 5-minute logging chore into a 5-second snap.

🌟 Why TrackFit?
Traditional fitness apps require tedious searching and manual weighing. TrackFit removes these barriers through three core "Friction Killers":

📸 AI Food Vision: Powered by Google Gemini 2.5 Flash, users can snap or upload a photo of their meal. The AI identifies ingredients, estimates portion sizes, and returns structured data.

🎙️ Natural Language Logging: Integrated with the Web Speech API, the app allows for hands-free logging—simply speak what you ate to see it logged.

🍳 Smart Recipe Engine: A dynamic database that scales to over 500+ meals. It intelligently filters suggestions based on your remaining daily calorie budget to prevent overeating.

🏗️ Technical Architecture
TrackFit is built on a modern, serverless stack designed for speed and security:

Framework: Next.js (App Router) for high-performance rendering.

Styling: Tailwind CSS with a custom Dark/Light mode theme system.

Backend & Auth: Supabase utilizing PostgreSQL and Row Level Security (RLS) to ensure user data remains private and encrypted.

Intelligence: * Google Gemini AI: For multimodal image analysis and natural language processing.

CalorieNinjas API: For verified nutritional data and micronutrient breakdowns.

Visualization: Recharts for responsive weight projection and macro-tracking graphs.

🚀 Key Functionalities
1. Intelligent Dashboards
Dynamic Goals: Automatically calculates BMR and TDEE based on age, height, activity level, and goals (Bulking, Cutting, or Maintenance).

Macro Breakdown: Real-time tracking of Protein, Carbs, Fats, Fiber, and Sodium.

2. Frictionless Utilities
Copy Yesterday: One-click meal duplication for those with consistent meal plans.

Water Tracker: Quick-access hydration logging.

Weight Projection: Historical data visualization to track progress over 5D, 1M, and 1Y periods.

🛠️ Local Setup
Clone & Install:

Bash
git clone https://github.com/VectorLiver/trackfit.git
cd trackfit
npm install
Environment Variables: Create a .env.local and add your credentials:

Code snippet
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_CALORIENINJAS_KEY=...
GEMINI_API_KEY=...
Start Dev Server:

Bash
npm run dev
