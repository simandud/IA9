// Mock data for the application

export const userData = {
  name: "Alex Johnson",
  email: "alex@wellnessai.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  joinDate: "2024-01-15",
  level: 12,
  points: 2840,
  streak: 14,
  goals: {
    weight: { current: 75, target: 70, unit: "kg" },
    steps: { current: 8234, target: 10000, unit: "steps" },
    calories: { current: 1850, target: 2000, unit: "kcal" },
    water: { current: 6, target: 8, unit: "glasses" },
    sleep: { current: 7.5, target: 8, unit: "hours" }
  }
};

export const weeklyProgress = [
  { day: 'Mon', fitness: 85, nutrition: 75, mental: 90, sleep: 70 },
  { day: 'Tue', fitness: 78, nutrition: 82, mental: 85, sleep: 80 },
  { day: 'Wed', fitness: 92, nutrition: 88, mental: 88, sleep: 75 },
  { day: 'Thu', fitness: 88, nutrition: 90, mental: 92, sleep: 85 },
  { day: 'Fri', fitness: 95, nutrition: 85, mental: 87, sleep: 90 },
  { day: 'Sat', fitness: 90, nutrition: 92, mental: 95, sleep: 88 },
  { day: 'Sun', fitness: 87, nutrition: 88, mental: 90, sleep: 92 }
];

export const exercises = [
  {
    id: 1,
    name: "Morning Yoga",
    category: "Flexibility",
    duration: 30,
    calories: 120,
    difficulty: "Beginner",
    description: "Start your day with energizing yoga poses to improve flexibility and mindfulness.",
    icon: "🧘"
  },
  {
    id: 2,
    name: "HIIT Cardio",
    category: "Cardio",
    duration: 20,
    calories: 250,
    difficulty: "Advanced",
    description: "High-intensity interval training to boost metabolism and burn calories fast.",
    icon: "🔥"
  },
  {
    id: 3,
    name: "Strength Training",
    category: "Strength",
    duration: 45,
    calories: 200,
    difficulty: "Intermediate",
    description: "Build muscle and increase strength with resistance exercises.",
    icon: "💪"
  },
  {
    id: 4,
    name: "Evening Walk",
    category: "Cardio",
    duration: 30,
    calories: 150,
    difficulty: "Beginner",
    description: "Gentle walk to unwind and maintain cardiovascular health.",
    icon: "🚶"
  },
  {
    id: 5,
    name: "Core Workout",
    category: "Strength",
    duration: 15,
    calories: 100,
    difficulty: "Intermediate",
    description: "Targeted exercises to strengthen your core and improve posture.",
    icon: "⭐"
  },
  {
    id: 6,
    name: "Swimming",
    category: "Full Body",
    duration: 45,
    calories: 300,
    difficulty: "Intermediate",
    description: "Low-impact full-body workout perfect for all fitness levels.",
    icon: "🏊"
  }
];

export const mealPlans = [
  {
    id: 1,
    meal: "Breakfast",
    time: "08:00",
    name: "Protein Power Bowl",
    calories: 450,
    protein: 25,
    carbs: 45,
    fats: 18,
    description: "Greek yogurt, granola, berries, and almonds",
    icon: "🥣"
  },
  {
    id: 2,
    meal: "Snack",
    time: "11:00",
    name: "Green Smoothie",
    calories: 180,
    protein: 8,
    carbs: 28,
    fats: 5,
    description: "Spinach, banana, protein powder, and almond milk",
    icon: "🥤"
  },
  {
    id: 3,
    meal: "Lunch",
    time: "13:00",
    name: "Grilled Chicken Salad",
    calories: 520,
    protein: 45,
    carbs: 35,
    fats: 22,
    description: "Mixed greens, grilled chicken, quinoa, avocado, and olive oil dressing",
    icon: "🥗"
  },
  {
    id: 4,
    meal: "Snack",
    time: "16:00",
    name: "Fruit & Nuts",
    calories: 200,
    protein: 6,
    carbs: 25,
    fats: 10,
    description: "Apple slices with almond butter",
    icon: "🍎"
  },
  {
    id: 5,
    meal: "Dinner",
    time: "19:00",
    name: "Salmon & Veggies",
    calories: 550,
    protein: 40,
    carbs: 45,
    fats: 25,
    description: "Baked salmon, sweet potato, and steamed broccoli",
    icon: "🐟"
  }
];

export const achievements = [
  { id: 1, name: "First Week Complete", icon: "🎯", unlocked: true, date: "2024-01-22" },
  { id: 2, name: "10,000 Steps Master", icon: "👟", unlocked: true, date: "2024-01-28" },
  { id: 3, name: "Early Bird", icon: "🌅", unlocked: true, date: "2024-02-05" },
  { id: 4, name: "Hydration Hero", icon: "💧", unlocked: true, date: "2024-02-10" },
  { id: 5, name: "2-Week Streak", icon: "🔥", unlocked: true, date: "2024-02-15" },
  { id: 6, name: "Yoga Master", icon: "🧘", unlocked: false },
  { id: 7, name: "30-Day Challenge", icon: "🏆", unlocked: false },
  { id: 8, name: "Marathon Ready", icon: "🏃", unlocked: false }
];

export const aiTips = [
  {
    id: 1,
    category: "Fitness",
    tip: "Your performance peaks in late afternoon. Schedule intense workouts between 4-6 PM for optimal results.",
    confidence: 95,
    icon: "💡"
  },
  {
    id: 2,
    category: "Nutrition",
    tip: "You're consistently low on protein at breakfast. Add eggs or Greek yogurt to boost morning protein by 15g.",
    confidence: 88,
    icon: "🥚"
  },
  {
    id: 3,
    category: "Sleep",
    tip: "Your sleep quality improves by 23% when you avoid screens 1 hour before bedtime. Try reading instead!",
    confidence: 92,
    icon: "😴"
  },
  {
    id: 4,
    category: "Hydration",
    tip: "You drink 40% more water on days you exercise in the morning. Consider AM workouts to boost hydration.",
    confidence: 85,
    icon: "💧"
  },
  {
    id: 5,
    category: "Mental Health",
    tip: "Your mood scores are highest after outdoor activities. Try to get 20 minutes of sunlight daily.",
    confidence: 90,
    icon: "🌞"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "The Science of Sleep: Why 8 Hours Isn't For Everyone",
    category: "Sleep",
    author: "Dr. Sarah Mitchell",
    date: "2024-02-15",
    readTime: 8,
    image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800",
    excerpt: "Discover how your chronotype determines your ideal sleep duration and timing for optimal health and performance."
  },
  {
    id: 2,
    title: "Intermittent Fasting: A Complete Beginner's Guide",
    category: "Nutrition",
    author: "Alex Chen, RD",
    date: "2024-02-12",
    readTime: 12,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800",
    excerpt: "Learn the different fasting protocols, benefits, and how to start intermittent fasting safely and effectively."
  },
  {
    id: 3,
    title: "Building Mental Resilience Through Mindfulness",
    category: "Mental Health",
    author: "Dr. James Thompson",
    date: "2024-02-10",
    readTime: 10,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800",
    excerpt: "Evidence-based mindfulness techniques to reduce stress, anxiety, and improve overall mental well-being."
  },
  {
    id: 4,
    title: "The Ultimate Guide to Progressive Overload",
    category: "Fitness",
    author: "Mike Rodriguez, CPT",
    date: "2024-02-08",
    readTime: 15,
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    excerpt: "Master the principle of progressive overload to continuously improve strength and muscle growth."
  },
  {
    id: 5,
    title: "Hydration Myths Debunked: What Science Really Says",
    category: "Wellness",
    author: "Dr. Emily Watson",
    date: "2024-02-05",
    readTime: 7,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800",
    excerpt: "Separate fact from fiction about hydration needs, electrolytes, and optimal water intake."
  },
  {
    id: 6,
    title: "Plant-Based Protein: Complete Guide for Athletes",
    category: "Nutrition",
    author: "Alex Chen, RD",
    date: "2024-02-01",
    readTime: 11,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
    excerpt: "Everything you need to know about plant-based proteins, complete amino acids, and meal planning."
  }
];

export const motivationalQuotes = [
  "Your body can stand almost anything. It's your mind you have to convince.",
  "The only bad workout is the one that didn't happen.",
  "Progress, not perfection.",
  "Small daily improvements lead to stunning long-term results.",
  "Your health is an investment, not an expense.",
  "The best project you'll ever work on is you.",
  "Strive for progress, not perfection.",
  "Don't wish for it, work for it."
];

export const wellnessStats = {
  totalUsers: "2.5M+",
  workoutsCompleted: "50M+",
  mealsTracked: "100M+",
  averageWeightLoss: "8.5kg",
  userSatisfaction: "4.9/5"
};
