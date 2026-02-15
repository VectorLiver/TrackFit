'use client'
import { useEffect, useState, useRef } from 'react'
import { createClient } from '@/utils/supabase'
import { useRouter } from 'next/navigation' 
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Settings, Search, Trash2, Droplets, Utensils, TrendingUp, Copy, Lightbulb, ChevronLeft, Plus, Activity, User, LogOut, Sun, Moon, Flame, BookOpen, PlusCircle, Calendar, RefreshCw, ChefHat, Clock, Info, Mic, Camera, ImagePlus, X } from 'lucide-react'

// --- 🇮🇳 THE MASTER RECIPE DATABASE ---
const BASE_RECIPES = [
  { id: 1, name: "Kanda Poha", calories: 250, protein: 5, carbs: 45, fat: 7, fiber: 3, sodium: 300, time: "15m", type: "Breakfast", image: "🥣", ingredients: ["100g Thick Poha", "20g Raw Peanuts", "50g Onion", "1 tsp Mustard Seeds", "1/2 tsp Turmeric", "1 tbsp Peanut Oil"], instructions: ["Rinse 100g poha and let sit for 5 mins.", "Heat 1 tbsp oil. Fry peanuts, then set aside.", "Add mustard seeds and onions. Sauté until translucent.", "Stir in turmeric and salt. Fold in poha.", "Cook on low for 2 mins. Garnish with peanuts."] },
  { id: 2, name: "Moong Dal Chilla", calories: 210, protein: 12, carbs: 28, fat: 5, fiber: 6, sodium: 280, time: "20m", type: "Breakfast", image: "🥞", ingredients: ["100g Yellow Moong Dal (soaked)", "10g Ginger", "1 Green Chili", "1/4 tsp Hing", "1 tsp Ghee"], instructions: ["Drain dal and blend with ginger, chili, and water into a batter.", "Stir in hing and salt.", "Heat a tawa. Pour a ladle of batter and spread circularly.", "Drizzle ghee. Cook until golden, flip, and cook the other side."] },
  { id: 3, name: "Paneer Bhurji & Roti", calories: 380, protein: 20, carbs: 35, fat: 18, fiber: 5, sodium: 400, time: "15m", type: "Breakfast", image: "🧀", ingredients: ["100g Paneer (crumbled)", "50g Onion", "50g Tomato", "1 tbsp Ghee", "1/2 tsp Cumin", "1 Whole Wheat Roti (40g)"], instructions: ["Heat ghee, add cumin seeds.", "Sauté onions until golden, then add tomatoes and cook until soft.", "Stir in spices and crumbled paneer.", "Mix well and cook for 3 mins. Serve with roti."] },
  { id: 4, name: "Egg Anda Bhurji", calories: 290, protein: 18, carbs: 10, fat: 20, fiber: 2, sodium: 380, time: "10m", type: "Breakfast", image: "🍳", ingredients: ["3 Large Eggs", "50g Onion", "30g Tomato", "1 tbsp Butter", "1 Green Chili"], instructions: ["Whisk eggs in a bowl with salt.", "Heat butter, sauté onions and chilies.", "Add tomatoes and cook for 1 min.", "Pour in eggs and scramble continuously until cooked."] },
  { id: 5, name: "Rajma Chawal", calories: 420, protein: 18, carbs: 65, fat: 8, fiber: 15, sodium: 450, time: "30m", type: "Lunch", image: "🍛", ingredients: ["150g Cooked Rajma", "100g Cooked Basmati Rice", "50g Onion (pureed)", "50g Tomato (pureed)", "1 tbsp Ghee", "1 tsp Rajma Masala"], instructions: ["Heat ghee, cook onion puree until brown.", "Add tomato puree and rajma masala. Cook until oil separates.", "Add cooked rajma and 1/2 cup water.", "Simmer for 10 mins. Serve over rice."] },
  { id: 6, name: "Palak Paneer & Roti", calories: 480, protein: 22, carbs: 40, fat: 25, fiber: 8, sodium: 500, time: "25m", type: "Dinner", image: "🍲", ingredients: ["100g Paneer (cubed)", "150g Spinach", "1 tbsp Fresh Cream", "2 cloves Garlic", "1 tbsp Oil", "2 Rotis"], instructions: ["Blanch spinach for 2 mins, then puree.", "Sauté garlic in oil, add spinach puree and spices. Simmer for 3 mins.", "Fold in paneer cubes and cook for 2 mins.", "Stir in cream and serve with rotis."] },
  { id: 7, name: "Dal Tadka & Jeera Rice", calories: 390, protein: 15, carbs: 60, fat: 10, fiber: 10, sodium: 400, time: "25m", type: "Lunch", image: "🥘", ingredients: ["150g Cooked Yellow Dal", "100g Cooked Rice", "1 tbsp Ghee", "1 tsp Cumin Seeds", "2 cloves Garlic", "1 Dried Red Chili"], instructions: ["Ensure dal is boiled and mashed.", "Heat ghee, add cumin, garlic, and chili. Fry until golden.", "Pour tadka over dal.", "Toss rice with a pinch of cumin and serve."] },
  { id: 8, name: "Soya Chunks Curry", calories: 320, protein: 28, carbs: 25, fat: 8, fiber: 9, sodium: 380, time: "20m", type: "Lunch", image: "🍛", ingredients: ["50g Dry Soya Chunks", "50g Tomato Puree", "2 tbsp Yogurt", "1 tbsp Oil", "1 tsp Coriander Powder"], instructions: ["Boil soya chunks for 5 mins, rinse, and squeeze out all water.", "Heat oil, add tomato puree and spices. Cook for 3 mins.", "Whisk in yogurt.", "Add soya chunks, cover, and simmer for 5-7 minutes."] },
  { id: 9, name: "Bhindi Masala", calories: 180, protein: 4, carbs: 20, fat: 10, fiber: 6, sodium: 200, time: "15m", type: "Dinner", image: "🥗", ingredients: ["200g Okra (chopped)", "50g Onion", "1 tbsp Mustard Oil", "1/2 tsp Amchur", "1/2 tsp Cumin"], instructions: ["Dry okra completely before chopping.", "Heat mustard oil until smoking, add cumin.", "Fry okra uncovered for 10 mins until crisp.", "Add onions, salt, and amchur. Cook for 3 mins."] },
  { id: 10, name: "Dal Makhani", calories: 450, protein: 16, carbs: 45, fat: 22, fiber: 14, sodium: 520, time: "40m", type: "Dinner", image: "🍲", ingredients: ["150g Cooked Black Urad Dal", "1 tbsp Butter", "2 tbsp Fresh Cream", "50g Tomato Puree", "1 tsp Kashmiri Chili"], instructions: ["Mash cooked dal slightly.", "Heat butter, add tomato puree and cook for 4 mins.", "Add chili powder and mashed dal.", "Simmer on very low heat for 20 mins. Finish with cream."] },
  { id: 11, name: "Curd Rice (Thayir Sadam)", calories: 280, protein: 8, carbs: 45, fat: 7, fiber: 2, sodium: 300, time: "10m", type: "Lunch", image: "🍚", ingredients: ["120g Overcooked White Rice", "100g Plain Yogurt", "1 tsp Oil", "1/2 tsp Mustard Seeds", "5 Curry Leaves", "20g Pomegranate"], instructions: ["Mash cooled rice and mix with yogurt and salt.", "Heat oil, temper mustard seeds and curry leaves.", "Pour tempering over rice.", "Garnish with pomegranate seeds."] },
  { id: 12, name: "Chole Masala", calories: 350, protein: 14, carbs: 50, fat: 12, fiber: 12, sodium: 550, time: "30m", type: "Lunch", image: "🍲", ingredients: ["150g Cooked Chickpeas", "50g Onion (chopped)", "50g Tomato (pureed)", "1 tbsp Oil", "1 tbsp Chole Masala"], instructions: ["Heat oil, sauté onions until deep brown.", "Add tomato puree and chole masala. Cook until oil separates.", "Add chickpeas and 1/2 cup water.", "Simmer for 10 minutes."] },
  { id: 13, name: "Chicken Tikka Masala", calories: 550, protein: 45, carbs: 20, fat: 30, fiber: 4, sodium: 700, time: "35m", type: "Dinner", image: "🥘", ingredients: ["150g Raw Chicken Breast", "2 tbsp Yogurt", "100g Tomato Puree", "1 tbsp Heavy Cream", "1 tbsp Oil", "1 tsp Kasuri Methi"], instructions: ["Marinate chicken in yogurt and spices for 15 mins.", "Pan-sear chicken until charred. Set aside.", "In the same pan, cook tomato puree for 5 mins.", "Add chicken, cream, and kasuri methi. Simmer for 2 mins."] },
  { id: 14, name: "Home-Style Chicken Curry", calories: 420, protein: 40, carbs: 15, fat: 20, fiber: 3, sodium: 550, time: "40m", type: "Lunch", image: "🍲", ingredients: ["200g Chicken (bone-in)", "100g Onion (pureed)", "50g Tomato (pureed)", "1 tbsp Mustard Oil", "1 tsp Ginger-Garlic Paste", "1 tsp Chicken Masala"], instructions: ["Heat mustard oil, add whole spices.", "Fry onion and ginger-garlic paste until brown.", "Add tomato puree and masala. Cook for 3 mins.", "Add chicken, sear for 5 mins. Add water, cover, and cook for 15-20 mins."] },
  { id: 15, name: "Chicken Biryani", calories: 650, protein: 35, carbs: 70, fat: 25, fiber: 5, sodium: 850, time: "45m", type: "Lunch", image: "🥘", ingredients: ["150g Marinated Chicken", "80g Raw Basmati Rice", "1 tbsp Ghee", "20g Fried Onions", "Mint Leaves", "Saffron Milk"], instructions: ["Boil rice with spices until 70% cooked. Drain.", "Place raw marinated chicken at the bottom of a heavy pot.", "Layer rice over chicken.", "Top with fried onions, mint, saffron, and ghee.", "Seal tightly and dum cook on very low heat for 30 mins."] },
  { id: 16, name: "Fish Curry (Meen Kuzhambu)", calories: 380, protein: 30, carbs: 12, fat: 22, fiber: 2, sodium: 600, time: "25m", type: "Dinner", image: "🐟", ingredients: ["150g White Fish Fillet", "2 tbsp Tamarind Paste", "1/4 cup Coconut Milk", "1 tbsp Coconut Oil", "1/2 tsp Mustard Seeds", "10 Curry Leaves"], instructions: ["Heat oil, temper mustard seeds and curry leaves.", "Add tamarind paste mixed with water and spices. Boil.", "Slide in fish pieces. Cover and simmer for 8 mins.", "Stir in coconut milk and remove from heat."] },
  { id: 17, name: "Mutton Sukka", calories: 450, protein: 32, carbs: 10, fat: 30, fiber: 3, sodium: 600, time: "45m", type: "Dinner", image: "🍖", ingredients: ["200g Mutton", "30g Fresh Grated Coconut", "1 tbsp Coconut Oil", "50g Onion", "1 tsp Black Pepper", "Curry Leaves"], instructions: ["Pressure cook mutton with turmeric and water until tender.", "Dry roast grated coconut until golden.", "Heat oil, sauté onions and curry leaves.", "Add cooked mutton and fry on high heat.", "Add roasted coconut and pepper. Stir fry until dry."] },
  { id: 18, name: "Egg Curry & Rice", calories: 450, protein: 20, carbs: 55, fat: 16, fiber: 4, sodium: 500, time: "20m", type: "Lunch", image: "🍛", ingredients: ["2 Hard-Boiled Eggs", "100g Cooked Basmati Rice", "50g Onion", "50g Tomato", "1 tbsp Oil", "1/2 tsp Garam Masala"], instructions: ["Slit boiled eggs and fry lightly in oil. Remove.", "Sauté onions until brown. Add tomato puree and spices.", "Cook gravy until oil separates. Add water and eggs. Simmer for 5 mins.", "Serve over rice."] },
  { id: 19, name: "Pepper Chicken (Dry)", calories: 340, protein: 38, carbs: 8, fat: 16, fiber: 2, sodium: 450, time: "20m", type: "Dinner", image: "🍗", ingredients: ["200g Boneless Chicken Breast", "1 tbsp Coconut Oil", "1.5 tsp Crushed Black Pepper", "1/2 tsp Fennel Seeds", "50g Onion", "Curry Leaves"], instructions: ["Marinate chicken in salt and turmeric.", "Heat coconut oil. Add fennel seeds and curry leaves.", "Sauté onions until translucent.", "Add chicken and sear. Add black pepper.", "Stir fry until cooked through and dry."] },
  { id: 20, name: "Roasted Phool Makhana", calories: 120, protein: 3, carbs: 20, fat: 3, fiber: 4, sodium: 150, time: "5m", type: "Snack", image: "🥣", ingredients: ["30g Phool Makhana", "1 tsp Ghee", "1/2 tsp Chaat Masala", "1/4 tsp Black Pepper"], instructions: ["Dry roast makhana in a pan for 4-5 mins until crisp.", "Turn heat to lowest setting. Add ghee and spices.", "Toss quickly to coat evenly. Remove from heat immediately."] },
  { id: 21, name: "Sprouted Moong Salad", calories: 180, protein: 12, carbs: 30, fat: 2, fiber: 8, sodium: 200, time: "10m", type: "Snack", image: "🥗", ingredients: ["100g Sprouted Green Moong", "30g Cucumber", "30g Tomato", "20g Onion", "1 tbsp Lemon Juice", "1/2 tsp Chaat Masala"], instructions: ["In a bowl, combine sprouts, chopped cucumber, tomato, and onion.", "Drizzle with lemon juice.", "Sprinkle chaat masala and salt. Toss thoroughly."] },
  { id: 22, name: "Berry Protein Smoothie", calories: 250, protein: 25, carbs: 30, fat: 4, fiber: 6, sodium: 120, time: "5m", type: "Breakfast", image: "🥤", ingredients: ["1 scoop Vanilla Whey", "100g Frozen Berries", "200ml Almond Milk", "1 tbsp Chia Seeds"], instructions: ["Add milk to a blender.", "Add protein powder, berries, and chia seeds.", "Blend on high for 60 seconds until smooth."] },
  { id: 23, name: "Avocado Egg Toast", calories: 320, protein: 14, carbs: 22, fat: 18, fiber: 7, sodium: 350, time: "10m", type: "Breakfast", image: "🍞", ingredients: ["1 slice Sourdough Bread", "50g Ripe Avocado", "1 Large Egg", "1/2 tsp Olive Oil", "Chili Flakes"], instructions: ["Toast sourdough.", "Mash avocado and spread on toast.", "Fry egg in olive oil and place on top.", "Season with chili flakes and salt."] },
  { id: 24, name: "Chicken & Quinoa Salad", calories: 450, protein: 40, carbs: 45, fat: 12, fiber: 8, sodium: 400, time: "15m", type: "Lunch", image: "🥗", ingredients: ["150g Grilled Chicken", "80g Cooked Quinoa", "50g Salad Greens", "30g Cherry Tomatoes", "20g Cucumber", "1 tbsp Balsamic Vinaigrette"], instructions: ["Create a bed of greens in a bowl.", "Scatter tomatoes and cucumbers.", "Add quinoa and sliced chicken.", "Drizzle with vinaigrette and toss."] },
  { id: 25, name: "Garlic Butter Steak", calories: 750, protein: 55, carbs: 50, fat: 35, fiber: 6, sodium: 750, time: "25m", type: "Dinner", image: "🥩", ingredients: ["200g Lean Sirloin Steak", "150g Sweet Potato", "1 tbsp Butter", "2 cloves Garlic", "1 tbsp Olive Oil"], instructions: ["Roast diced sweet potatoes with olive oil at 200°C for 20 mins.", "Pat steak dry, season heavily with salt and pepper.", "Sear steak in hot skillet for 3 mins per side.", "Add butter and crushed garlic. Baste steak for 2 mins.", "Rest steak, slice, and serve with potatoes."] }
];

// --- THE AI EXPANSION ENGINE ---
const MODIFIERS = [
    { prefix: "Spicy", calMod: 1.05, proMod: 1, carbMod: 1, fatMod: 1.1, addIng: "1 tsp Extra Red Chili Powder", addInst: "Add extra chili powder for intense heat." },
    { prefix: "High-Protein", calMod: 1.2, proMod: 1.5, carbMod: 1, fatMod: 1, addIng: "50g Extra Protein Source", addInst: "Mix in extra protein source during cooking." },
    { prefix: "Low-Fat", calMod: 0.85, proMod: 1, carbMod: 1, fatMod: 0.5, addIng: "Replace oil with cooking spray", addInst: "Use a non-stick pan with zero-calorie spray." },
    { prefix: "Garlic-Infused", calMod: 1.02, proMod: 1, carbMod: 1, fatMod: 1.05, addIng: "3 extra cloves minced garlic", addInst: "Sauté extra garlic at the very beginning." },
    { prefix: "Keto-Friendly", calMod: 0.9, proMod: 1.2, carbMod: 0.3, fatMod: 1.3, addIng: "Replace carbs with cauliflower/lettuce", addInst: "Substitute all heavy carbs with low-carb alternatives." },
    { prefix: "Cheesy", calMod: 1.3, proMod: 1.1, carbMod: 1, fatMod: 1.4, addIng: "30g Melted Cheese", addInst: "Garnish with a thick layer of melted cheese before serving." },
    { prefix: "Quick 5-Min", calMod: 1, proMod: 1, carbMod: 1, fatMod: 1, addIng: "Pre-chopped ingredients", addInst: "Use pre-cooked or pre-chopped ingredients to speed up the process." },
    { prefix: "Double-Portion", calMod: 2, proMod: 2, carbMod: 2, fatMod: 2, addIng: "Double all ingredients", addInst: "Cook in a much larger pot." },
    { prefix: "Lemon-Herb", calMod: 1, proMod: 1, carbMod: 1, fatMod: 1, addIng: "Fresh Lemon Juice & Cilantro", addInst: "Squeeze fresh lemon over the top just before serving." },
    { prefix: "Street-Style", calMod: 1.25, proMod: 1, carbMod: 1.1, fatMod: 1.3, addIng: "1 tbsp extra butter & Chaat Masala", addInst: "Cook on high heat with extra butter and finish with chaat masala." },
    { prefix: "Homestyle Light", calMod: 0.9, proMod: 1, carbMod: 1, fatMod: 0.7, addIng: "Less oil, more water", addInst: "Cook with the lid closed using steam instead of oil." },
    { prefix: "Fiery Pepper", calMod: 1.05, proMod: 1, carbMod: 1, fatMod: 1, addIng: "2 tsp Crushed Black Pepper", addInst: "Heavily coat the main ingredient in crushed black pepper." },
    { prefix: "Creamy", calMod: 1.4, proMod: 1, carbMod: 1, fatMod: 1.6, addIng: "3 tbsp Heavy Cream", addInst: "Stir in heavy cream right after turning off the heat." },
    { prefix: "Protein-Packed", calMod: 1.15, proMod: 1.4, carbMod: 1, fatMod: 1, addIng: "1 scoop unflavored protein powder", addInst: "Whisk protein powder into the liquid base." },
    { prefix: "Vegan", calMod: 0.95, proMod: 0.8, carbMod: 1.1, fatMod: 0.9, addIng: "Replace dairy/meat with Tofu & Nut Milk", addInst: "Use plant-based alternatives for all animal products." },
    { prefix: "Gluten-Free", calMod: 1, proMod: 1, carbMod: 1, fatMod: 1, addIng: "Use GF bread/flour", addInst: "Ensure all grain products used are certified gluten-free." },
    { prefix: "Sweet & Savory", calMod: 1.1, proMod: 1, carbMod: 1.2, fatMod: 1, addIng: "1 tsp Honey or Jaggery", addInst: "Drizzle honey or dissolve jaggery into the sauce." },
    { prefix: "Roasted", calMod: 1, proMod: 1, carbMod: 1, fatMod: 0.8, addIng: "Bake instead of fry", addInst: "Place ingredients on a baking sheet at 200C instead of pan-frying." },
    { prefix: "Smoky", calMod: 1, proMod: 1, carbMod: 1, fatMod: 1, addIng: "1 piece of charcoal for Dhungar method", addInst: "Place hot charcoal in a bowl, add ghee, and cover the pot to smoke the food." },
    { prefix: "Jumbo", calMod: 1.5, proMod: 1.5, carbMod: 1.5, fatMod: 1.5, addIng: "1.5x all ingredients", addInst: "Simply increase the portion sizes by 50%." }
];

const generateExpandedDatabase = () => {
    let expanded = [...BASE_RECIPES]; 
    let idCounter = 100;
    BASE_RECIPES.forEach(recipe => {
        MODIFIERS.forEach(mod => {
            expanded.push({
                id: idCounter++,
                name: `${mod.prefix} ${recipe.name}`,
                calories: Math.round(recipe.calories * mod.calMod),
                protein: Math.round(recipe.protein * mod.proMod),
                carbs: Math.round(recipe.carbs * mod.carbMod),
                fat: Math.round(recipe.fat * mod.fatMod),
                fiber: recipe.fiber,
                sodium: Math.round(recipe.sodium * mod.calMod),
                time: recipe.time,
                type: recipe.type,
                image: recipe.image,
                ingredients: [...recipe.ingredients, mod.addIng],
                instructions: [...recipe.instructions, mod.addInst]
            });
        });
    });
    return expanded;
};

const RECIPE_DATABASE = generateExpandedDatabase();

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true) 
  
  // Navigation States
  const [view, setView] = useState('dashboard') 
  const [activeTab, setActiveTab] = useState('food') 
  
  // App States
  const [foodName, setFoodName] = useState('')
  const [calories, setCalories] = useState('')
  const [macroData, setMacroData] = useState({ protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 })
  const [logs, setLogs] = useState<any[]>([])
  const [weightLogs, setWeightLogs] = useState<any[]>([])
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [user, setUser] = useState<any>(null)
  
  // Hardware States (Friction Killers)
  const [isListening, setIsListening] = useState(false)
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)
  
  // NEW: Upload State & Ref
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)

  // Dynamic Weight Scaling States
  const [baseFoodData, setBaseFoodData] = useState<any>(null)
  const [foodWeight, setFoodWeight] = useState('')
  
  // Custom Foods States
  const [customFoods, setCustomFoods] = useState<any[]>([])
  const [isCreatingFood, setIsCreatingFood] = useState(false)
  const [customForm, setCustomForm] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' })

  // Weight Logging States
  const [currentWeightInput, setCurrentWeightInput] = useState('')
  const [weightDate, setWeightDate] = useState(new Date().toISOString().split('T')[0]) 
  const [weightFilter, setWeightFilter] = useState('1m') 
  
  // Smart Suggestion State
  const [suggestionSeed, setSuggestionSeed] = useState(0)
  
  // Recipe Tab State
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null)
  const [recipeSearch, setRecipeSearch] = useState('') 

  // Profile State
  const [profile, setProfile] = useState({ 
      calorie_goal: 2000, current_weight: 0, height: 0, age: 0, gender: 'male', activity_level: 'sedentary', diet_goal: 'maintenance' 
  })

  const supabase = createClient()
  const router = useRouter()

  // --- THEME UTILS ---
  const cBg = isDarkMode ? 'bg-gray-950 text-gray-100' : 'bg-slate-50 text-slate-800'
  const cCard = isDarkMode ? 'bg-gray-900 border-gray-800 shadow-xl' : 'bg-white border-slate-200 shadow-sm'
  const cInput = isDarkMode ? 'bg-gray-950 border-gray-800 text-white placeholder-gray-600' : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
  const cTextMuted = isDarkMode ? 'text-gray-400' : 'text-slate-500'
  const cHover = isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-slate-50'

  // --- CALCULATIONS ---
  const totalCalories = logs.reduce((sum, log) => sum + log.calories_consumed, 0)
  const totalProtein = logs.reduce((sum, log) => sum + (log.protein || 0), 0)
  const totalCarbs = logs.reduce((sum, log) => sum + (log.carbs || 0), 0)
  const totalFat = logs.reduce((sum, log) => sum + (log.fat || 0), 0)
  const remaining = profile.calorie_goal - totalCalories
  const progressPercent = Math.min((totalCalories / profile.calorie_goal) * 100, 100)
  
  const actualMealsLogged = logs.filter(log => log.food_name !== 'Water (250ml)').length
  const waterGlasses = logs.length - actualMealsLogged

  const getSmartSuggestion = () => {
    if (remaining <= 0) return { message: "You hit your calorie limit for today! Hydrate and rest up.", food: null };
    const targetMealsPerDay = 4; 
    const mealsRemaining = Math.max(1, targetMealsPerDay - actualMealsLogged); 
    const targetCaloriesForNextMeal = Math.round(remaining / mealsRemaining);

    const heavyMeal = [
        { message: `You have ${remaining} kcal and ~${mealsRemaining} meals left. Try something filling (~${targetCaloriesForNextMeal} kcal).`, food: "Chicken Biryani" },
        { message: `With ${mealsRemaining} meals left, you can afford a larger dish (~${targetCaloriesForNextMeal} kcal).`, food: "Dal Makhani" }
    ];
    const normalMeal = [
        { message: `You're pacing perfectly. Aim for ~${targetCaloriesForNextMeal} kcal for your next meal.`, food: "Palak Paneer" },
        { message: `Right on track! A balanced meal (~${targetCaloriesForNextMeal} kcal) fits perfectly right now.`, food: "Poha" }
    ];
    const lightMeal = [
        { message: `Running low on calories. Try a light option (~${targetCaloriesForNextMeal} kcal).`, food: "Moong Dal Chilla" },
        { message: `Pace yourself! Try a low-calorie filler (~${targetCaloriesForNextMeal} kcal).`, food: "Upma" }
    ];
    const snack = [
        { message: `Careful! Stick to low-cal snacks.`, food: "Roasted Makhana" },
        { message: `Tight budget! Fill up on a high-volume snack.`, food: "Sprouted Moong Salad" }
    ];

    let pool = [];
    if (targetCaloriesForNextMeal > 500) pool = heavyMeal;
    else if (targetCaloriesForNextMeal > 300) pool = normalMeal;
    else if (targetCaloriesForNextMeal > 150) pool = lightMeal;
    else pool = snack;

    return pool[suggestionSeed % pool.length];
  }

  const activeSuggestion = getSmartSuggestion();
  const searchedRecipes = RECIPE_DATABASE.filter(r => r.name.toLowerCase().includes(recipeSearch.toLowerCase()))
  const idealRecipes = searchedRecipes.filter(r => r.calories <= remaining + 50).sort((a, b) => b.calories - a.calories).slice(0, 50)

  const getFilteredWeights = () => {
      if (weightFilter === 'all') return weightLogs;
      const now = new Date(); const cutoff = new Date();
      if (weightFilter === '5d') cutoff.setDate(now.getDate() - 5)
      if (weightFilter === '1m') cutoff.setMonth(now.getMonth() - 1)
      if (weightFilter === '1y') cutoff.setFullYear(now.getFullYear() - 1)
      if (weightFilter === '5y') cutoff.setFullYear(now.getFullYear() - 5)
      return weightLogs.filter(log => new Date(log.logged_at) >= cutoff)
  }
  const filteredWeightLogs = getFilteredWeights()

  useEffect(() => {
    setMounted(true)
    const init = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return router.push('/login')
      setUser(user)
      const { data: profileData } = await supabase.from('profiles').select('*').eq('id', user.id).single()
      if (profileData) {
          setProfile({
              calorie_goal: profileData.calorie_goal || 2000, current_weight: profileData.current_weight || 0,
              height: profileData.height || 0, age: profileData.age || 0, gender: profileData.gender || 'male',
              activity_level: profileData.activity_level || 'sedentary', diet_goal: profileData.diet_goal || 'maintenance'
          })
      }
      fetchLogs(user.id); fetchWeightLogs(user.id); fetchCustomFoods(user.id)
    }
    init()
  }, [])

  const fetchLogs = async (userId: string) => {
      const todayStr = new Date().toISOString().split('T')[0]
      const { data } = await supabase.from('meal_logs').select('*').eq('user_id', userId).gte('logged_at', todayStr).order('logged_at', { ascending: false })
      if (data) setLogs(data)
  }
  const fetchWeightLogs = async (userId: string) => {
      const { data } = await supabase.from('weight_logs').select('*').eq('user_id', userId).order('logged_at', { ascending: true })
      if (data) setWeightLogs(data)
  }
  const fetchCustomFoods = async (userId: string) => {
      const { data } = await supabase.from('custom_foods').select('*').eq('user_id', userId).order('created_at', { ascending: false })
      if (data) setCustomFoods(data)
  }

  // --- ACTIONS ---
  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  const copyYesterday = async () => {
    if (!user) return
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
    const yStr = yesterday.toISOString().split('T')[0]
    const { data: oldLogs } = await supabase.from('meal_logs').select('*').eq('user_id', user.id).gte('logged_at', yStr).lt('logged_at', new Date().toISOString().split('T')[0])
    if (!oldLogs || oldLogs.length === 0) return alert("Nothing logged yesterday!")
    const newLogs = oldLogs.map(log => ({
        user_id: user.id, food_name: log.food_name, calories_consumed: log.calories_consumed,
        protein: log.protein, carbs: log.carbs, fat: log.fat, fiber: log.fiber, sodium: log.sodium
    }))
    await supabase.from('meal_logs').insert(newLogs)
    fetchLogs(user.id)
  }

  // --- NEW: THE FRICTION KILLERS (VOICE, CAMERA, UPLOAD) ---
  const startVoiceRecognition = () => {
      // @ts-ignore
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
          alert("Voice recognition is not supported in this browser. Try Chrome or Safari.");
          return;
      }
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      
      recognition.onstart = () => setIsListening(true);
      
      recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setIsListening(false);
          searchForFood(transcript); 
      };
      
      recognition.onerror = (event: any) => {
          setIsListening(false);
          alert("Microphone error: " + event.error);
      };
      
      recognition.start();
  };

  const startCamera = async () => {
      setIsCameraOpen(true);
      try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
          streamRef.current = stream;
          if (videoRef.current) {
              videoRef.current.srcObject = stream;
          }
      } catch (err) {
          alert("Camera access denied or unavailable.");
          setIsCameraOpen(false);
      }
  }

  const stopCamera = () => {
      if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
      }
      setIsCameraOpen(false);
      setIsAnalyzing(false);
      setPreviewImage(null);
  }

  const capturePhoto = async () => {
      if (!videoRef.current) return;
      setIsAnalyzing(true);
      try {
          const canvas = document.createElement('canvas');
          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;
          const ctx = canvas.getContext('2d');
          if (!ctx) throw new Error("Could not get canvas context");
          ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
          const base64Image = canvas.toDataURL('image/jpeg', 0.5);

          const response = await fetch('/api/analyze-food', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ image: base64Image })
          });
          if (!response.ok) throw new Error("API Route failed");
          const data = await response.json();
          
          stopCamera();
          searchForFood(data.foodDescription); 
      } catch (err) {
          alert("AI Vision Analysis failed. Make sure your API key is correct in .env.local!");
          stopCamera();
      }
  }

  // NEW: Upload File Logic
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onloadend = async () => {
          const base64String = reader.result as string;
          setPreviewImage(base64String);
          setIsAnalyzing(true);

          try {
              const response = await fetch('/api/analyze-food', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ image: base64String })
              });
              if (!response.ok) throw new Error("API Route failed");
              const data = await response.json();
              
              setIsAnalyzing(false);
              setPreviewImage(null);
              searchForFood(data.foodDescription); 
          } catch (err) {
              alert("AI Vision Analysis failed. Make sure your API key is correct in .env.local!");
              setIsAnalyzing(false);
              setPreviewImage(null);
          }
          if (fileInputRef.current) fileInputRef.current.value = '';
      };
      reader.readAsDataURL(file);
  };

  const searchForFood = async (queryToSearch: string) => {
    if (!queryToSearch) return
    setFoodName(queryToSearch)
    setIsSearching(true); setSearchResults([])
    setBaseFoodData(null) 
    try {
      const res = await fetch(`https://api.calorieninjas.com/v1/nutrition?query=${queryToSearch}`, { headers: { 'X-Api-Key': process.env.NEXT_PUBLIC_CALORIENINJAS_KEY! } })
      const data = await res.json()
      if (data.items?.length > 0) setSearchResults(data.items)
      else alert('No food found')
    } catch (e) { alert('Error searching') }
    setIsSearching(false)
  }

  const handleSearch = () => searchForFood(foodName)

  const logAllResults = async () => {
      const inserts = searchResults.map(item => ({
          user_id: user.id,
          food_name: `${item.serving_size_g}g ${item.name}`,
          calories_consumed: item.calories,
          protein: item.protein_g,
          carbs: item.carbohydrates_total_g,
          fat: item.fat_total_g,
          fiber: item.fiber_g || 0,
          sodium: item.sodium_mg || 0
      }))
      const { error } = await supabase.from('meal_logs').insert(inserts)
      if (!error) {
          setFoodName(''); setSearchResults([]); fetchLogs(user.id);
      }
  }

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newWeight = e.target.value
      setFoodWeight(newWeight)
      if (baseFoodData && newWeight !== '') {
          const weightNum = parseFloat(newWeight)
          if (isNaN(weightNum)) return
          const multiplier = weightNum / baseFoodData.serving_size_g
          setCalories(Math.round(baseFoodData.calories * multiplier).toString())
          setMacroData({
              protein: Number((baseFoodData.protein_g * multiplier).toFixed(1)), carbs: Number((baseFoodData.carbohydrates_total_g * multiplier).toFixed(1)),
              fat: Number((baseFoodData.fat_total_g * multiplier).toFixed(1)), fiber: Number(((baseFoodData.fiber_g || 0) * multiplier).toFixed(1)), sodium: Number(((baseFoodData.sodium_mg || 0) * multiplier).toFixed(1))
          })
      } else {
          setCalories('0'); setMacroData({ protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 })
      }
  }

  const handleAddMeal = async () => {
    if (!foodName || !calories) return
    const finalFoodName = baseFoodData && foodWeight ? `${foodWeight}g ${foodName}` : foodName
    const { error } = await supabase.from('meal_logs').insert([{ 
      user_id: user.id, food_name: finalFoodName, calories_consumed: Math.round(parseFloat(calories)),
      protein: macroData.protein, carbs: macroData.carbs, fat: macroData.fat, fiber: macroData.fiber, sodium: macroData.sodium
    }])
    if (!error) { setFoodName(''); setCalories(''); setBaseFoodData(null); setFoodWeight(''); setSearchResults([]); fetchLogs(user.id) }
  }

  const logRecipe = async (recipe: any) => {
      await supabase.from('meal_logs').insert([{
          user_id: user.id, food_name: recipe.name, calories_consumed: recipe.calories,
          protein: recipe.protein, carbs: recipe.carbs, fat: recipe.fat, fiber: recipe.fiber, sodium: recipe.sodium
      }])
      fetchLogs(user.id)
      alert(`${recipe.name} logged successfully!`)
      setActiveTab('food') 
  }

  const handleSaveCustomFood = async () => {
      if (!customForm.name || !customForm.calories) return alert("Name and Calories are required!")
      const { error } = await supabase.from('custom_foods').insert([{
          user_id: user.id, name: customForm.name, calories: Math.round(parseFloat(customForm.calories)),
          protein: parseFloat(customForm.protein) || 0, carbs: parseFloat(customForm.carbs) || 0, fat: parseFloat(customForm.fat) || 0, fiber: 0, sodium: 0
      }])
      if (!error) { setCustomForm({ name: '', calories: '', protein: '', carbs: '', fat: '' }); setIsCreatingFood(false); fetchCustomFoods(user.id) } 
      else alert("Error saving custom recipe.")
  }

  const logCustomFood = async (food: any) => {
      await supabase.from('meal_logs').insert([{
          user_id: user.id, food_name: food.name, calories_consumed: food.calories,
          protein: food.protein, carbs: food.carbs, fat: food.fat, fiber: food.fiber, sodium: food.sodium
      }])
      fetchLogs(user.id)
  }

  const addWater = async () => {
      await supabase.from('meal_logs').insert([{ user_id: user.id, food_name: 'Water (250ml)', calories_consumed: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, sodium: 0 }])
      fetchLogs(user.id)
  }

  const deleteLog = async (id: string) => {
      const { error } = await supabase.from('meal_logs').delete().eq('id', id)
      if (!error) fetchLogs(user.id) 
  }

  const logWeight = async () => {
    if (!currentWeightInput || !weightDate) return
    const { error } = await supabase.from('weight_logs').insert([{ user_id: user.id, weight: parseFloat(currentWeightInput), logged_at: weightDate }])
    if (!error) {
        await supabase.from('profiles').update({ current_weight: parseFloat(currentWeightInput) }).eq('id', user.id)
        setCurrentWeightInput(''); setWeightDate(new Date().toISOString().split('T')[0]); fetchWeightLogs(user.id)
    } else alert("Error saving weight log.")
  }

  const clearWeightHistory = async () => {
      if (!window.confirm("Are you sure you want to delete ALL your weight history? This cannot be undone.")) return
      const { error } = await supabase.from('weight_logs').delete().eq('user_id', user.id)
      if (!error) { setWeightLogs([]); await supabase.from('profiles').update({ current_weight: 0 }).eq('id', user.id); setProfile({...profile, current_weight: 0}) } 
  }

  const saveProfile = async () => {
    let bmr = profile.gender === 'male' ? (10 * profile.current_weight) + (6.25 * profile.height) - (5 * profile.age) + 5 : (10 * profile.current_weight) + (6.25 * profile.height) - (5 * profile.age) - 161
    const multipliers: any = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725 }
    let finalCalories = Math.round(bmr * (multipliers[profile.activity_level] || 1.2))
    if (profile.diet_goal === 'cutting') finalCalories -= 500; else if (profile.diet_goal === 'bulking') finalCalories += 500;
    const { error } = await supabase.from('profiles').upsert({ id: user.id, ...profile, calorie_goal: finalCalories })
    if (!error) { setProfile({ ...profile, calorie_goal: finalCalories }); setView('dashboard') }
  }

  if (!mounted) return null

  // --- VIEW 1: PROFILE / SETTINGS ---
  if (view === 'profile') {
    return (
      <div className={`min-h-screen ${cBg} p-6 lg:p-12 transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-center mb-10">
             <button onClick={() => setView('dashboard')} className={`flex items-center ${cTextMuted} hover:text-blue-500 font-bold transition-colors`}><ChevronLeft className="w-5 h-5 mr-1" /> Back to Dashboard</button>
             <h1 className="text-3xl font-black tracking-tight">Profile Settings</h1>
             <div className="w-32"></div>
          </div>
          <div className={`flex flex-col lg:flex-row gap-8`}>
            <div className={`w-full lg:w-1/3 flex flex-col items-center ${cCard} border p-8 rounded-[32px]`}>
               <div className="w-32 h-32 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-inner"><User className="w-16 h-16" /></div>
               <h2 className="text-xl font-black mb-1">{user?.email?.split('@')[0] || "User"}</h2>
               <p className={`${cTextMuted} text-xs font-bold uppercase tracking-widest`}>Goal: {profile.calorie_goal} kcal</p>
               <button onClick={handleLogout} className="w-full flex items-center justify-center bg-red-500/10 text-red-500 hover:bg-red-500/20 font-bold p-3 rounded-xl mt-8 transition-colors"><LogOut className="w-4 h-4 mr-2" /> Sign Out</button>
            </div>
            <div className={`w-full lg:w-2/3 ${cCard} border p-8 md:p-10 rounded-[32px] space-y-6`}>
              <div className="bg-blue-500/10 p-5 rounded-2xl border border-blue-500/20">
                <label className="flex items-center text-blue-500 font-bold text-xs mb-3 uppercase tracking-wider"><Activity className="w-4 h-4 mr-2" /> Primary Goal</label>
                <select value={profile.diet_goal || 'maintenance'} onChange={(e) => setProfile({...profile, diet_goal: e.target.value})} className={`w-full ${cInput} p-3.5 rounded-xl border focus:outline-none focus:border-blue-500 transition-all font-medium`}>
                  <option value="cutting">Cutting (-500 kcal)</option><option value="maintenance">Maintenance (+0 kcal)</option><option value="bulking">Bulking (+500 kcal)</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block ${cTextMuted} text-[10px] font-bold uppercase tracking-widest mb-2 ml-1`}>Gender</label>
                  <select value={profile.gender} onChange={(e) => setProfile({...profile, gender: e.target.value})} className={`w-full ${cInput} p-3.5 rounded-xl border focus:outline-none transition-all`}>
                    <option value="male">Male</option><option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className={`block ${cTextMuted} text-[10px] font-bold uppercase tracking-widest mb-2 ml-1`}>Activity Level</label>
                  <select value={profile.activity_level} onChange={(e) => setProfile({...profile, activity_level: e.target.value})} className={`w-full ${cInput} p-3.5 rounded-xl border focus:outline-none transition-all`}>
                    <option value="sedentary">Sedentary</option><option value="light">Light</option><option value="moderate">Moderate</option><option value="active">Active</option>
                  </select>
                </div>
                <div>
                  <label className={`block ${cTextMuted} text-[10px] font-bold uppercase tracking-widest mb-2 ml-1`}>Age</label>
                  <input type="number" value={profile.age || ''} onChange={(e) => setProfile({...profile, age: parseInt(e.target.value)})} className={`w-full ${cInput} p-3.5 rounded-xl border focus:outline-none transition-all`}/>
                </div>
                <div>
                   <label className={`block ${cTextMuted} text-[10px] font-bold uppercase tracking-widest mb-2 ml-1`}>Weight (kg)</label>
                   <input type="number" value={profile.current_weight || ''} onChange={(e) => setProfile({...profile, current_weight: parseFloat(e.target.value)})} className={`w-full ${cInput} p-3.5 rounded-xl border focus:outline-none transition-all`}/>
                </div>
                <div className="md:col-span-2">
                  <label className={`block ${cTextMuted} text-[10px] font-bold uppercase tracking-widest mb-2 ml-1`}>Height (cm)</label>
                  <input type="number" value={profile.height || ''} onChange={(e) => setProfile({...profile, height: parseFloat(e.target.value)})} className={`w-full ${cInput} p-3.5 rounded-xl border focus:outline-none transition-all`}/>
                </div>
              </div>
              <button onClick={saveProfile} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold p-4 rounded-xl mt-4 transition-all active:scale-95 shadow-lg shadow-blue-500/20">Save & Update Calculations</button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // --- VIEW 2: MAIN DASHBOARD ---
  return (
    <div className={`min-h-screen ${cBg} font-sans transition-colors duration-300 selection:bg-blue-500/30`}>
      <nav className={`${isDarkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-slate-200'} border-b sticky top-0 z-50 shadow-sm`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-500 text-gray-950 p-2 rounded-xl shadow-md"><Flame className="w-6 h-6" /></div>
             <h1 className="text-2xl font-black tracking-tight">TrackFit</h1>
          </div>
          <div className="hidden md:flex bg-gray-500/10 p-1 rounded-xl">
              <button onClick={() => setActiveTab('food')} className={`flex items-center px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'food' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow text-blue-600') : cTextMuted}`}><Utensils className="w-4 h-4 mr-2" /> Food Log</button>
              <button onClick={() => setActiveTab('recipes')} className={`flex items-center px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'recipes' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow text-emerald-600') : cTextMuted}`}><ChefHat className="w-4 h-4 mr-2" /> Recipes</button>
              <button onClick={() => setActiveTab('weight')} className={`flex items-center px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'weight' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow text-blue-600') : cTextMuted}`}><TrendingUp className="w-4 h-4 mr-2" /> Weight Graph</button>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:block text-right mr-4">
                <p className={`${cTextMuted} text-[10px] font-bold uppercase tracking-widest`}>Daily Target</p>
                <p className="font-bold">{profile.calorie_goal} <span className="text-sm font-normal opacity-50">kcal</span></p>
             </div>
             <button onClick={() => setIsDarkMode(!isDarkMode)} className={`p-2.5 rounded-full border transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-700 text-yellow-400' : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-600'}`}>{isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}</button>
             <button onClick={() => setView('profile')} className={`p-2.5 rounded-full border transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:bg-gray-700' : 'bg-slate-100 border-slate-200 hover:bg-slate-200'}`}><Settings className="w-5 h-5" /></button>
          </div>
        </div>
      </nav>

      <div className="md:hidden flex px-6 py-4 gap-2">
          <button onClick={() => setActiveTab('food')} className={`flex-1 flex items-center justify-center py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'food' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow text-blue-600') : cTextMuted}`}>Food</button>
          <button onClick={() => setActiveTab('recipes')} className={`flex-1 flex items-center justify-center py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'recipes' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow text-emerald-600') : cTextMuted}`}>Recipes</button>
          <button onClick={() => setActiveTab('weight')} className={`flex-1 flex items-center justify-center py-3 rounded-xl text-sm font-bold transition-all ${activeTab === 'weight' ? (isDarkMode ? 'bg-gray-800 text-white' : 'bg-white shadow text-blue-600') : cTextMuted}`}>Weight</button>
      </div>

      <div className="max-w-7xl mx-auto p-6 md:p-8">

        {/* --- TAB 1: FOOD --- */}
        {activeTab === 'food' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-bottom-4">
              <div className="lg:col-span-8 flex flex-col gap-8">
                  <div className={`${cCard} border rounded-[32px] p-8 md:p-10 relative overflow-hidden`}>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                          <div>
                              <p className={`${cTextMuted} text-xs font-bold uppercase tracking-widest mb-2`}>Eaten Today</p>
                              <p className="text-6xl md:text-7xl font-black tracking-tighter">{Math.round(totalCalories)}</p>
                          </div>
                          <div className="md:text-right">
                              <p className={`${cTextMuted} text-xs font-bold uppercase tracking-widest mb-2`}>Remaining</p>
                              <p className="text-5xl md:text-6xl font-black text-emerald-500 tracking-tighter">{Math.round(remaining)}</p>
                          </div>
                      </div>
                      <div className={`w-full ${isDarkMode ? 'bg-gray-800' : 'bg-slate-100'} h-4 rounded-full mb-10 overflow-hidden`}>
                          <div className={`h-full rounded-full transition-all duration-1000 ${totalCalories > profile.calorie_goal ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${progressPercent}%` }}></div>
                      </div>
                      <div className={`grid grid-cols-3 gap-6 text-center pt-8 border-t ${isDarkMode ? 'border-gray-800' : 'border-slate-100'}`}>
                          <div><span className="text-xs text-blue-500 font-bold uppercase tracking-widest mb-1 block">Protein</span><span className="text-2xl font-black">{Math.round(totalProtein)}g</span></div>
                          <div><span className="text-xs text-orange-500 font-bold uppercase tracking-widest mb-1 block">Carbs</span><span className="text-2xl font-black">{Math.round(totalCarbs)}g</span></div>
                          <div><span className="text-xs text-yellow-500 font-bold uppercase tracking-widest mb-1 block">Fat</span><span className="text-2xl font-black">{Math.round(totalFat)}g</span></div>
                      </div>
                  </div>

                  <div className={`${cCard} border rounded-[32px] p-8`}>
                      <div className="flex justify-between items-center mb-6">
                         <h3 className="text-xl font-black tracking-tight">Today's Log</h3>
                         <button onClick={copyYesterday} className={`flex items-center text-sm font-bold ${cTextMuted} hover:text-blue-500 transition-colors`}><Copy className="w-4 h-4 mr-2" /> Copy Yesterday</button>
                      </div>
                      <div className="space-y-3">
                          {logs.length === 0 ? (
                              <div className={`py-12 border-2 border-dashed ${isDarkMode ? 'border-gray-800' : 'border-slate-200'} rounded-2xl text-center flex flex-col items-center`}>
                                  <Utensils className={`w-12 h-12 mb-4 opacity-50 ${cTextMuted}`} />
                                  <p className={`${cTextMuted} font-medium`}>Your plate is empty today. Search for food to begin logging.</p>
                              </div>
                          ) : logs.map((log) => (
                              <div key={log.id} className={`${cHover} p-5 rounded-2xl border ${isDarkMode ? 'border-gray-800/50' : 'border-slate-100'} flex justify-between items-center group transition-colors`}>
                                  <div className="flex items-center gap-5">
                                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${log.food_name === 'Water (250ml)' ? 'bg-blue-500/10 text-blue-500' : 'bg-orange-500/10 text-orange-500'}`}>
                                          {log.food_name === 'Water (250ml)' ? <Droplets className="w-5 h-5"/> : <Utensils className="w-5 h-5"/>}
                                      </div>
                                      <div>
                                          <p className="font-bold text-lg capitalize">{log.food_name}</p>
                                          {log.food_name !== 'Water (250ml)' && (
                                              <p className={`${cTextMuted} text-[11px] mt-1 font-bold uppercase tracking-wider`}>
                                                  P:{Math.round(log.protein)} C:{Math.round(log.carbs)} F:{Math.round(log.fat)} <span className="mx-2 opacity-50">|</span> 
                                                  Fib: {log.fiber || 0}g • Na: {log.sodium || 0}mg
                                              </p>
                                          )}
                                      </div>
                                  </div>
                                  <div className="flex items-center gap-6">
                                      <span className="text-2xl font-black">{Math.round(log.calories_consumed)}</span>
                                      <button onClick={() => deleteLog(log.id)} className={`${cTextMuted} hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 p-2`}><Trash2 className="w-5 h-5" /></button>
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-6">
                  
                  {/* --- LIGHTNING LOG TOOL --- */}
                  <div className={`${cCard} border rounded-[32px] p-6`}>
                      <h3 className="font-bold mb-4 flex items-center"><Search className="w-4 h-4 mr-2"/> Lightning Log</h3>
                      <div className="flex gap-2 mb-4 relative">
                          <div className="relative flex-1 flex items-center">
                              <input type="text" placeholder="e.g. 2 eggs & toast..." value={foodName} onChange={(e) => setFoodName(e.target.value)} className={`w-full ${cInput} pl-4 pr-[104px] py-4 rounded-2xl border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all font-medium`} onKeyDown={(e) => e.key === 'Enter' && handleSearch()}/>
                              <div className="absolute right-2 flex items-center gap-1">
                                  {/* Hidden File Input */}
                                  <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
                                  
                                  <button onClick={() => fileInputRef.current?.click()} className={`p-2 rounded-xl ${isDarkMode ? 'text-purple-400 hover:bg-gray-800' : 'text-purple-600 hover:bg-purple-50'} transition-colors`} title="Upload Photo"><ImagePlus className="w-5 h-5" /></button>
                                  <button onClick={startVoiceRecognition} className={`p-2 rounded-xl ${isDarkMode ? 'text-blue-400 hover:bg-gray-800' : 'text-blue-600 hover:bg-blue-50'} transition-colors`} title="Voice Log"><Mic className="w-5 h-5" /></button>
                                  <button onClick={startCamera} className={`p-2 rounded-xl ${isDarkMode ? 'text-emerald-400 hover:bg-gray-800' : 'text-emerald-600 hover:bg-emerald-50'} transition-colors`} title="AI Food Vision"><Camera className="w-5 h-5" /></button>
                              </div>
                          </div>
                          <button onClick={handleSearch} disabled={isSearching} className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-2xl font-bold transition-all active:scale-95 shadow-lg shadow-blue-500/20 disabled:opacity-50">{isSearching ? '...' : 'Find'}</button>
                      </div>

                      {searchResults.length > 1 && (
                          <div className="mb-4 animate-in fade-in slide-in-from-top-2">
                              <button onClick={logAllResults} className="w-full bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black py-4 rounded-2xl shadow-xl shadow-emerald-500/20 active:scale-95 transition-all flex items-center justify-center text-lg">
                                  <Plus className="w-6 h-6 mr-2" /> Log Entire Meal ({searchResults.reduce((sum, item) => sum + item.calories, 0).toFixed(0)} kcal)
                              </button>
                          </div>
                      )}

                      {searchResults.length > 0 && (
                          <div className={`border ${isDarkMode ? 'border-gray-800' : 'border-slate-200'} rounded-2xl max-h-60 overflow-y-auto mb-4 p-2`}>
                              {searchResults.map((item: any, idx) => (
                              <div key={idx} onClick={() => { 
                                  setFoodName(item.name); setBaseFoodData(item); setFoodWeight(item.serving_size_g.toString()); 
                                  setCalories(item.calories); setMacroData({ protein: item.protein_g, carbs: item.carbohydrates_total_g, fat: item.fat_total_g, fiber: item.fiber_g || 0, sodium: item.sodium_mg || 0 }); 
                                  setSearchResults([]) 
                              }} className={`p-4 ${cHover} rounded-xl cursor-pointer flex justify-between items-center transition-colors`}>
                                  <div className="flex flex-col">
                                      <span className="capitalize font-bold">{item.name}</span>
                                      <span className={`${cTextMuted} text-[10px] mt-1 uppercase tracking-widest font-bold`}>{item.serving_size_g}g | P:{item.protein_g} C:{item.carbohydrates_total_g} F:{item.fat_total_g}</span>
                                  </div>
                                  <span className="text-blue-500 font-bold">{item.calories} kcal</span>
                              </div>
                              ))}
                          </div>
                      )}

                      {baseFoodData && (
                          <div className={`p-5 rounded-3xl mt-4 mb-2 shadow-inner ${isDarkMode ? 'bg-gray-800/40 border-gray-700/50' : 'bg-blue-50/50 border-blue-100'} border animate-in zoom-in-95 duration-200`}>
                              <div className="flex justify-between items-center mb-5">
                                  <h4 className="font-bold capitalize text-lg flex items-center"><Utensils className="w-4 h-4 mr-2 text-blue-500"/> {foodName}</h4>
                                  <button onClick={() => setBaseFoodData(null)} className={`text-sm font-bold ${cTextMuted} hover:text-red-500 transition-colors`}>✕ Cancel</button>
                              </div>
                              <div className="grid grid-cols-2 gap-4 mb-5">
                                  <div><label className={`block text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-1.5 ml-1`}>Weight (grams)</label><input type="number" value={foodWeight} onChange={handleWeightChange} className={`w-full ${cInput} p-3 rounded-2xl border focus:outline-none focus:border-blue-500 font-black text-xl text-blue-500 transition-all shadow-sm`} /></div>
                                  <div><label className={`block text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-1.5 ml-1`}>Calories</label><input type="number" value={calories} readOnly className={`w-full ${cInput} p-3 rounded-2xl border opacity-70 font-black text-xl bg-transparent`} /></div>
                              </div>
                              <div className={`flex justify-around text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-6 bg-gray-500/10 p-3 rounded-xl`}>
                                 <span className="text-blue-500">P: {macroData.protein}g</span><span className="text-orange-500">C: {macroData.carbs}g</span><span className="text-yellow-500">F: {macroData.fat}g</span>
                              </div>
                              <button onClick={handleAddMeal} className="w-full bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center text-base"><Plus className="w-5 h-5 mr-1" /> Add to Diary</button>
                          </div>
                      )}
                  </div>

                  <div className={`${cCard} border rounded-[32px] p-6`}>
                      <div className="flex justify-between items-center mb-4">
                          <h3 className="font-bold flex items-center"><BookOpen className="w-4 h-4 mr-2"/> My Recipes</h3>
                          <button onClick={() => setIsCreatingFood(!isCreatingFood)} className="text-blue-500 hover:text-blue-400 font-bold text-sm flex items-center transition-colors">
                              {isCreatingFood ? 'Cancel' : <><PlusCircle className="w-4 h-4 mr-1" /> New</>}
                          </button>
                      </div>
                      {isCreatingFood && (
                          <div className={`p-4 rounded-2xl mb-4 ${isDarkMode ? 'bg-gray-800' : 'bg-slate-50'} border ${isDarkMode ? 'border-gray-700' : 'border-slate-200'} animate-in fade-in slide-in-from-top-2`}>
                              <input type="text" placeholder="Recipe Name" value={customForm.name} onChange={e => setCustomForm({...customForm, name: e.target.value})} className={`w-full mb-3 ${cInput} p-3 rounded-xl border focus:outline-none focus:border-blue-500 text-sm`}/>
                              <div className="grid grid-cols-2 gap-3 mb-3">
                                  <div><label className={`text-[10px] font-bold uppercase ${cTextMuted} ml-1`}>Calories *</label><input type="number" placeholder="0" value={customForm.calories} onChange={e => setCustomForm({...customForm, calories: e.target.value})} className={`w-full ${cInput} p-3 rounded-xl border focus:outline-none focus:border-blue-500 text-sm`}/></div>
                                  <div><label className={`text-[10px] font-bold uppercase ${cTextMuted} ml-1`}>Protein (g)</label><input type="number" placeholder="0" value={customForm.protein} onChange={e => setCustomForm({...customForm, protein: e.target.value})} className={`w-full ${cInput} p-3 rounded-xl border focus:outline-none focus:border-blue-500 text-sm`}/></div>
                                  <div><label className={`text-[10px] font-bold uppercase ${cTextMuted} ml-1`}>Carbs (g)</label><input type="number" placeholder="0" value={customForm.carbs} onChange={e => setCustomForm({...customForm, carbs: e.target.value})} className={`w-full ${cInput} p-3 rounded-xl border focus:outline-none focus:border-blue-500 text-sm`}/></div>
                                  <div><label className={`text-[10px] font-bold uppercase ${cTextMuted} ml-1`}>Fat (g)</label><input type="number" placeholder="0" value={customForm.fat} onChange={e => setCustomForm({...customForm, fat: e.target.value})} className={`w-full ${cInput} p-3 rounded-xl border focus:outline-none focus:border-blue-500 text-sm`}/></div>
                              </div>
                              <button onClick={handleSaveCustomFood} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl mt-1 active:scale-95 transition-all shadow-md">Save Recipe</button>
                          </div>
                      )}
                      {customFoods.length === 0 && !isCreatingFood ? (
                          <p className={`${cTextMuted} text-xs text-center py-4 italic`}>No custom recipes saved yet.</p>
                      ) : (
                          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                              {customFoods.map(food => (
                                  <div key={food.id} className={`flex justify-between items-center p-4 rounded-2xl ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-slate-50 hover:bg-slate-100'} transition-colors border ${isDarkMode ? 'border-gray-700' : 'border-slate-200'}`}>
                                      <div>
                                          <p className="font-bold text-sm capitalize">{food.name}</p>
                                          <p className={`${cTextMuted} text-[10px] font-bold uppercase tracking-wider mt-1`}>{food.calories} kcal <span className="mx-1 opacity-50">|</span> P:{food.protein} C:{food.carbs} F:{food.fat}</p>
                                      </div>
                                      <button onClick={() => logCustomFood(food)} className="bg-emerald-500 hover:bg-emerald-400 text-gray-950 p-2.5 rounded-xl transition-transform active:scale-95 shadow-md shadow-emerald-500/20"><Plus className="w-4 h-4 font-black" /></button>
                                  </div>
                              ))}
                          </div>
                      )}
                  </div>

                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-[32px] p-6 flex justify-between items-center">
                      <div className="flex items-center gap-4">
                          <div className="bg-blue-500/20 p-3 rounded-2xl"><Droplets className="w-6 h-6 text-blue-500" /></div>
                          <div><p className="font-bold text-blue-600 dark:text-blue-400">Water</p><p className="text-[11px] text-blue-600/70 font-bold uppercase tracking-wider">{waterGlasses * 250}ml today</p></div>
                      </div>
                      <div className="flex items-center gap-4">
                          <span className="text-3xl font-black">{waterGlasses}</span>
                          <button onClick={addWater} className="w-12 h-12 bg-blue-600 text-white hover:bg-blue-500 rounded-full flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-blue-500/30"><Plus className="w-6 h-6" /></button>
                      </div>
                  </div>

                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-[32px] p-6 relative">
                      <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-3"><Lightbulb className="w-5 h-5 text-emerald-500" /><p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-widest">Smart Suggestion</p></div>
                          <button onClick={() => setSuggestionSeed(s => s + 1)} className="text-emerald-500 hover:text-emerald-400 transition-colors" title="Get new suggestion"><RefreshCw className="w-4 h-4" /></button>
                      </div>
                      <p className="text-sm font-medium leading-relaxed mb-4">{activeSuggestion.message}</p>
                      {activeSuggestion.food && (
                          <button onClick={() => { setActiveTab('recipes'); setRecipeSearch(activeSuggestion.food) }} className="text-xs font-bold bg-emerald-500 hover:bg-emerald-400 text-gray-950 px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center w-fit">
                              <ChefHat className="w-3 h-3 mr-2" /> Find {activeSuggestion.food} Recipes
                          </button>
                      )}
                  </div>
              </div>
          </div>
        )}

        {/* --- TAB 3: SMART RECIPES (500+ DYNAMIC DB) --- */}
        {activeTab === 'recipes' && (
            <div className="animate-in fade-in slide-in-from-bottom-4">
                
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-black tracking-tight flex items-center"><ChefHat className="w-8 h-8 mr-3 text-emerald-500"/> Recipe Database <span className="text-xs ml-3 bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">{RECIPE_DATABASE.length} Meals</span></h2>
                        <p className={`${cTextMuted} mt-2 font-medium`}>Hand-picked meals that perfectly fit your remaining <span className="text-emerald-500 font-bold">{remaining} kcal</span> budget.</p>
                    </div>
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                        <input type="text" placeholder="Search 500+ Recipes..." value={recipeSearch} onChange={(e) => setRecipeSearch(e.target.value)} className={`w-full ${cInput} pl-10 pr-4 py-3 rounded-2xl border focus:outline-none focus:border-emerald-500 transition-all font-medium`} />
                    </div>
                </div>

                {!selectedRecipe && (
                    <div className={`mb-8 p-5 rounded-3xl ${isDarkMode ? 'bg-blue-500/10 border-blue-500/20' : 'bg-blue-50 border-blue-100'} border flex flex-col gap-3 shadow-inner`}>
                        <div className="flex items-start gap-3">
                            <Info className={`w-5 h-5 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'} shrink-0 mt-0.5`} />
                            <div>
                                <p className={`text-sm font-black ${isDarkMode ? 'text-blue-400' : 'text-blue-700'}`}>How to use the Smart Database</p>
                                <p className={`text-xs mt-1 leading-relaxed ${isDarkMode ? 'text-blue-200/70' : 'text-blue-900/70'}`}>
                                    Recipes are mathematically generated and <strong>filtered by your remaining calories</strong>. If you don't see massive meals, it's because they exceed your daily budget! Click a tag below to auto-filter the database:
                                </p>
                            </div>
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2 items-center">
                            {['High-Protein', 'Keto-Friendly', 'Vegan', 'Spicy', 'Low-Fat', 'Creamy', 'Jumbo'].map(tag => (
                                <button 
                                    key={tag} 
                                    onClick={() => setRecipeSearch(tag)} 
                                    className={`text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all active:scale-95 ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-blue-300 border border-gray-700' : 'bg-white hover:bg-slate-100 text-blue-600 shadow-sm border border-slate-200'}`}
                                >
                                    {tag}
                                </button>
                            ))}
                            <button onClick={() => setRecipeSearch('')} className={`text-[10px] font-bold px-3 py-1.5 rounded-xl transition-all ml-2 ${isDarkMode ? 'text-gray-500 hover:text-white' : 'text-slate-400 hover:text-slate-800'}`}>Clear Filter</button>
                        </div>
                    </div>
                )}

                {selectedRecipe ? (
                    <div className={`${cCard} border rounded-[32px] p-8 md:p-12 relative max-w-4xl mx-auto animate-in zoom-in-95`}>
                        <button onClick={() => setSelectedRecipe(null)} className={`absolute top-8 left-8 p-2 rounded-full ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-slate-100 hover:bg-slate-200'} transition-colors`}><ChevronLeft className="w-6 h-6" /></button>
                        <div className="text-center mb-10 pt-4">
                            <span className="text-6xl mb-4 block">{selectedRecipe.image}</span>
                            <h2 className="text-3xl font-black mb-4">{selectedRecipe.name}</h2>
                            <div className="flex justify-center gap-4 text-sm font-bold uppercase tracking-widest">
                                <span className="flex items-center text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-lg"><Flame className="w-4 h-4 mr-1"/> {selectedRecipe.calories} kcal</span>
                                <span className={`flex items-center ${isDarkMode ? 'bg-gray-800' : 'bg-slate-100'} px-3 py-1.5 rounded-lg`}><Clock className="w-4 h-4 mr-1"/> {selectedRecipe.time}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                            <div>
                                <h4 className={`text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-4`}>Ingredients (Exact)</h4>
                                <ul className="space-y-3">{selectedRecipe.ingredients.map((ing: string, i: number) => (<li key={i} className="flex items-start font-medium"><span className="text-emerald-500 mr-2 mt-0.5">•</span> {ing}</li>))}</ul>
                            </div>
                            <div>
                                <h4 className={`text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-4`}>Instructions</h4>
                                <ol className="space-y-4">{selectedRecipe.instructions.map((step: string, i: number) => (<li key={i} className="flex font-medium"><span className="text-emerald-500 font-bold mr-3">{i+1}.</span> {step}</li>))}</ol>
                            </div>
                        </div>
                        <div className={`grid grid-cols-3 md:grid-cols-5 gap-4 text-center py-8 border-t border-b ${isDarkMode ? 'border-gray-800' : 'border-slate-200'} mb-10`}>
                            <div><span className={`text-[10px] uppercase font-bold tracking-widest ${cTextMuted} block mb-1`}>Protein</span><span className="text-xl font-black text-blue-500">{selectedRecipe.protein}g</span></div>
                            <div><span className={`text-[10px] uppercase font-bold tracking-widest ${cTextMuted} block mb-1`}>Carbs</span><span className="text-xl font-black text-orange-500">{selectedRecipe.carbs}g</span></div>
                            <div><span className={`text-[10px] uppercase font-bold tracking-widest ${cTextMuted} block mb-1`}>Fat</span><span className="text-xl font-black text-yellow-500">{selectedRecipe.fat}g</span></div>
                            <div><span className={`text-[10px] uppercase font-bold tracking-widest ${cTextMuted} block mb-1`}>Fiber</span><span className="text-xl font-black">{selectedRecipe.fiber || 0}g</span></div>
                            <div><span className={`text-[10px] uppercase font-bold tracking-widest ${cTextMuted} block mb-1`}>Sodium</span><span className="text-xl font-black">{selectedRecipe.sodium || 0}mg</span></div>
                        </div>
                        <button onClick={() => logRecipe(selectedRecipe)} className="w-full py-5 bg-emerald-500 hover:bg-emerald-400 text-gray-950 font-black text-lg rounded-2xl transition-all shadow-xl shadow-emerald-500/20 active:scale-95 flex justify-center items-center"><Plus className="w-6 h-6 mr-2" /> Log this Meal Instantly</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {idealRecipes.length === 0 ? (
                            <div className="col-span-3 text-center py-20">
                                <p className="text-xl font-bold">You don't have enough calories left for these meals! Stick to water or clear broth.</p>
                            </div>
                        ) : idealRecipes.map((recipe) => (
                            <div key={recipe.id} onClick={() => setSelectedRecipe(recipe)} className={`${cCard} border rounded-[32px] p-6 cursor-pointer hover:-translate-y-1 hover:shadow-2xl transition-all group`}>
                                <div className="flex justify-between items-start mb-6">
                                    <span className="text-5xl">{recipe.image}</span>
                                    <span className={`text-xs font-bold px-3 py-1 rounded-lg ${recipe.calories <= remaining ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'}`}>{recipe.calories} kcal</span>
                                </div>
                                <h3 className="text-xl font-black mb-2 group-hover:text-emerald-500 transition-colors line-clamp-1">{recipe.name}</h3>
                                <p className={`${cTextMuted} text-xs font-bold uppercase tracking-widest flex items-center mb-4`}><Clock className="w-3 h-3 mr-1" /> {recipe.time} • {recipe.type}</p>
                                <div className={`flex justify-between text-[10px] font-bold uppercase tracking-widest pt-4 border-t ${isDarkMode ? 'border-gray-800' : 'border-slate-100'}`}>
                                    <span className="text-blue-500">P: {recipe.protein}g</span><span className="text-orange-500">C: {recipe.carbs}g</span><span className="text-yellow-500">F: {recipe.fat}g</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}

        {/* --- TAB 4: WEIGHT TRACKER GRAPH (DESKTOP) --- */}
        {activeTab === 'weight' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in slide-in-from-right-4">
              <div className={`lg:col-span-8 ${cCard} border rounded-[32px] p-8 relative flex flex-col`}>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                      <h3 className="text-2xl font-black tracking-tight">Weight Projection</h3>
                      <div className={`flex gap-1 p-1 rounded-xl ${isDarkMode ? 'bg-gray-800' : 'bg-slate-100'}`}>
                          {['5D', '1M', '1Y', '5Y', 'ALL'].map(f => (
                              <button key={f} onClick={() => setWeightFilter(f.toLowerCase())} className={`text-xs font-bold px-4 py-2 rounded-lg transition-all ${weightFilter === f.toLowerCase() ? (isDarkMode ? 'bg-gray-700 text-blue-400 shadow-md' : 'bg-white text-blue-600 shadow-md') : `${cTextMuted} hover:text-blue-500`}`}>{f}</button>
                          ))}
                      </div>
                  </div>
                  {filteredWeightLogs.length === 0 ? (
                      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 min-h-[300px]"><TrendingUp className={`w-16 h-16 ${cTextMuted} mb-4 opacity-30`} /><p className={`${cTextMuted} font-medium`}>No data in this time range. Keep logging to see your progress!</p></div>
                  ) : (
                      <div className="h-[400px] w-full flex-1">
                          <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={filteredWeightLogs} margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
                                  <CartesianGrid strokeDasharray="4 4" stroke={isDarkMode ? '#374151' : '#e2e8f0'} vertical={false} />
                                  <XAxis dataKey="logged_at" stroke={isDarkMode ? '#9ca3af' : '#64748b'} fontSize={12} tickFormatter={(tick) => tick.slice(5)} tickMargin={15} axisLine={false} tickLine={false} />
                                  <YAxis stroke={isDarkMode ? '#9ca3af' : '#64748b'} fontSize={12} domain={['dataMin - 1', 'dataMax + 1']} axisLine={false} tickLine={false} />
                                  <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#111827' : '#ffffff', borderColor: isDarkMode ? '#1f2937' : '#e2e8f0', borderRadius: '16px', color: isDarkMode ? '#f3f4f6' : '#0f172a', fontWeight: 'bold', padding: '12px' }} itemStyle={{ color: '#3b82f6' }}/>
                                  <Line type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={5} dot={{ fill: isDarkMode ? '#111827' : '#ffffff', strokeWidth: 3, r: 6, stroke: '#3b82f6' }} activeDot={{ r: 8, fill: '#3b82f6' }} />
                              </LineChart>
                          </ResponsiveContainer>
                      </div>
                  )}
                  <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-gray-800' : 'border-slate-100'} flex justify-end`}>
                      <button onClick={clearWeightHistory} className="text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-600 flex items-center transition-colors bg-red-500/10 hover:bg-red-500/20 px-4 py-2 rounded-xl"><Trash2 className="w-4 h-4 mr-2" /> Clear History</button>
                  </div>
              </div>
              <div className="lg:col-span-4">
                  <div className={`${cCard} border rounded-[32px] p-8`}>
                      <h3 className={`text-[10px] font-bold uppercase tracking-widest mb-6 flex items-center ${cTextMuted}`}><Activity className="w-4 h-4 mr-2" /> Log Measurement</h3>
                      <div className="flex flex-col gap-5">
                          <div>
                              <label className={`block text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-2 ml-1`}><Calendar className="w-3 h-3 inline mr-1" /> Date</label>
                              <input type="date" value={weightDate} onChange={(e) => setWeightDate(e.target.value)} className={`w-full ${cInput} p-4 rounded-2xl text-sm font-bold focus:outline-none focus:border-blue-500 transition-all`} />
                          </div>
                          <div>
                              <label className={`block text-[10px] font-bold uppercase tracking-widest ${cTextMuted} mb-2 ml-1`}>Weight (kg)</label>
                              <input type="number" placeholder="e.g. 75.5" value={currentWeightInput} onChange={(e) => setCurrentWeightInput(e.target.value)} className={`w-full ${cInput} p-5 rounded-2xl text-center text-3xl font-black focus:outline-none focus:border-blue-500 transition-all`}/>
                          </div>
                          <button onClick={logWeight} disabled={!currentWeightInput || !weightDate} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl disabled:opacity-50 transition-all active:scale-95 shadow-xl shadow-blue-500/20 text-lg mt-2">Save Entry</button>
                      </div>
                  </div>
              </div>
            </div>
        )}

      </div>

      {/* --- HARDWARE OVERLAYS (VOICE, CAMERA, UPLOAD) --- */}
      {isListening && (
        <div className="fixed inset-0 z-50 bg-gray-950/80 flex flex-col items-center justify-center backdrop-blur-sm animate-in fade-in duration-300">
            <div className="w-40 h-40 bg-blue-500/20 rounded-full flex items-center justify-center animate-[ping_1.5s_ease-in-out_infinite]">
                <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-[0_0_50px_#2563eb]">
                    <Mic className="w-12 h-12 text-white" />
                </div>
            </div>
            <h2 className="text-white mt-10 text-3xl font-black tracking-tight">Listening...</h2>
            <p className="text-blue-300 mt-3 font-medium text-lg">"I ate 2 eggs and a coffee"</p>
            <button onClick={() => setIsListening(false)} className="mt-16 bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center transition-all active:scale-95">
                <X className="w-5 h-5 mr-2" /> Cancel
            </button>
        </div>
      )}

      {/* AI VISION CAMERA / UPLOAD OVERLAY */}
      {(isCameraOpen || previewImage) && (
        <div className="fixed inset-0 z-50 bg-gray-950/95 flex flex-col items-center justify-center backdrop-blur-md animate-in fade-in duration-300">
            
            <div className="relative w-full max-w-sm aspect-[3/4] bg-gray-900 rounded-[40px] overflow-hidden border border-gray-800 shadow-2xl">
                {isCameraOpen && (
                    <video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover transition-all duration-700 ${isAnalyzing ? 'opacity-30 blur-md scale-105' : 'opacity-100 scale-100'}`} />
                )}
                {previewImage && (
                    <img src={previewImage} alt="Uploaded food" className={`w-full h-full object-cover transition-all duration-700 ${isAnalyzing ? 'opacity-30 blur-md scale-105' : 'opacity-100 scale-100'}`} />
                )}
                
                {isAnalyzing ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-20">
                        <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mb-6"></div>
                        <p className="font-black tracking-widest uppercase text-sm text-emerald-400 drop-shadow-md">AI Analyzing Plate...</p>
                        <p className="text-xs text-gray-400 mt-2 font-medium">Identifying ingredients & macros</p>
                    </div>
                ) : (
                    <div className="absolute bottom-8 left-0 right-0 flex justify-center z-20">
                        {isCameraOpen && (
                            <button onClick={capturePhoto} className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border-[4px] border-white backdrop-blur-sm active:scale-90 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                                <div className="w-14 h-14 bg-white rounded-full"></div>
                            </button>
                        )}
                    </div>
                )}
            </div>
            
            <h2 className="text-white mt-10 text-2xl font-black tracking-tight flex items-center">
               {previewImage ? <ImagePlus className={`w-6 h-6 mr-3 ${isAnalyzing ? 'text-gray-600' : 'text-purple-400'}`} /> : <Camera className={`w-6 h-6 mr-3 ${isAnalyzing ? 'text-gray-600' : 'text-emerald-400'}`} />} 
               {isAnalyzing ? 'Processing...' : (previewImage ? 'Image Uploaded' : 'Snap your meal')}
            </h2>
            
            {!isAnalyzing && (
            <button onClick={stopCamera} className="mt-8 bg-red-500/20 hover:bg-red-500/40 border border-red-500/50 text-red-400 px-8 py-4 rounded-2xl font-bold flex items-center transition-all active:scale-95">
                <X className="w-5 h-5 mr-2" /> Close Overlay
            </button>
            )}
        </div>
      )}

    </div>
  )
}