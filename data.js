// Seed exercise library for FitFlow. Pure data — no DOM, no side effects.
// Each exercise: id, name, muscle group, equipment, difficulty, and default rep scheme.
const EXERCISES = [
  { id: "push-up",        name: "Push-Up",            muscle: "Chest",      equipment: "Bodyweight", difficulty: "Beginner",     sets: 3, reps: 12 },
  { id: "bench-press",    name: "Barbell Bench Press", muscle: "Chest",     equipment: "Barbell",    difficulty: "Intermediate", sets: 4, reps: 8 },
  { id: "incline-db",     name: "Incline Dumbbell Press", muscle: "Chest",  equipment: "Dumbbell",   difficulty: "Intermediate", sets: 3, reps: 10 },
  { id: "pull-up",        name: "Pull-Up",            muscle: "Back",       equipment: "Bodyweight", difficulty: "Advanced",     sets: 3, reps: 8 },
  { id: "bent-row",       name: "Bent-Over Row",      muscle: "Back",       equipment: "Barbell",    difficulty: "Intermediate", sets: 4, reps: 10 },
  { id: "lat-pulldown",   name: "Lat Pulldown",       muscle: "Back",       equipment: "Machine",    difficulty: "Beginner",     sets: 3, reps: 12 },
  { id: "back-squat",     name: "Back Squat",         muscle: "Legs",       equipment: "Barbell",    difficulty: "Intermediate", sets: 5, reps: 5 },
  { id: "lunge",          name: "Walking Lunge",      muscle: "Legs",       equipment: "Dumbbell",   difficulty: "Beginner",     sets: 3, reps: 12 },
  { id: "leg-press",      name: "Leg Press",          muscle: "Legs",       equipment: "Machine",    difficulty: "Beginner",     sets: 4, reps: 10 },
  { id: "deadlift",       name: "Deadlift",           muscle: "Legs",       equipment: "Barbell",    difficulty: "Advanced",     sets: 4, reps: 5 },
  { id: "ohp",            name: "Overhead Press",     muscle: "Shoulders",  equipment: "Barbell",    difficulty: "Intermediate", sets: 4, reps: 8 },
  { id: "lateral-raise",  name: "Lateral Raise",      muscle: "Shoulders",  equipment: "Dumbbell",   difficulty: "Beginner",     sets: 3, reps: 15 },
  { id: "bicep-curl",     name: "Dumbbell Bicep Curl", muscle: "Arms",      equipment: "Dumbbell",   difficulty: "Beginner",     sets: 3, reps: 12 },
  { id: "tricep-dip",     name: "Tricep Dip",         muscle: "Arms",       equipment: "Bodyweight", difficulty: "Intermediate", sets: 3, reps: 10 },
  { id: "plank",          name: "Plank",              muscle: "Core",       equipment: "Bodyweight", difficulty: "Beginner",     sets: 3, reps: 1 },
  { id: "russian-twist",  name: "Russian Twist",      muscle: "Core",       equipment: "Bodyweight", difficulty: "Beginner",     sets: 3, reps: 20 },
  { id: "hanging-leg",    name: "Hanging Leg Raise",  muscle: "Core",       equipment: "Bodyweight", difficulty: "Advanced",     sets: 3, reps: 12 },
  { id: "kettlebell-swing", name: "Kettlebell Swing", muscle: "Full Body",  equipment: "Kettlebell", difficulty: "Intermediate", sets: 4, reps: 15 },
  { id: "burpee",         name: "Burpee",             muscle: "Full Body",  equipment: "Bodyweight", difficulty: "Intermediate", sets: 4, reps: 12 },
  { id: "rowing",         name: "Rowing Machine",     muscle: "Full Body",  equipment: "Machine",    difficulty: "Beginner",     sets: 1, reps: 500 },
];

// Seed healthy meal library for FitFlow. Pure data — no DOM, no side effects.
// Each meal: id, name, category (meal time), calories, and macros (grams) per serving.
const MEALS = [
  { id: "oatmeal-berries",  name: "Oatmeal with Berries",        category: "Breakfast", calories: 320, protein: 12, carbs: 54, fat: 6 },
  { id: "greek-yogurt",     name: "Greek Yogurt & Honey",        category: "Breakfast", calories: 220, protein: 20, carbs: 24, fat: 5 },
  { id: "veggie-omelette",  name: "Veggie Omelette",             category: "Breakfast", calories: 280, protein: 21, carbs: 8,  fat: 18 },
  { id: "avocado-toast",    name: "Avocado Toast & Egg",         category: "Breakfast", calories: 350, protein: 14, carbs: 30, fat: 20 },
  { id: "protein-smoothie", name: "Protein Berry Smoothie",      category: "Breakfast", calories: 300, protein: 28, carbs: 38, fat: 5 },
  { id: "chicken-salad",    name: "Grilled Chicken Salad",       category: "Lunch",     calories: 420, protein: 38, carbs: 18, fat: 22 },
  { id: "quinoa-bowl",      name: "Quinoa Veggie Bowl",          category: "Lunch",     calories: 480, protein: 18, carbs: 62, fat: 16 },
  { id: "turkey-wrap",      name: "Turkey & Hummus Wrap",        category: "Lunch",     calories: 410, protein: 30, carbs: 40, fat: 14 },
  { id: "lentil-soup",      name: "Hearty Lentil Soup",          category: "Lunch",     calories: 340, protein: 20, carbs: 48, fat: 7 },
  { id: "tuna-poke",        name: "Tuna Poke Bowl",              category: "Lunch",     calories: 460, protein: 34, carbs: 50, fat: 12 },
  { id: "salmon-veg",       name: "Baked Salmon & Veggies",      category: "Dinner",    calories: 520, protein: 40, carbs: 22, fat: 28 },
  { id: "stir-fry",         name: "Chicken Veggie Stir-Fry",     category: "Dinner",    calories: 480, protein: 36, carbs: 42, fat: 16 },
  { id: "beef-broccoli",    name: "Lean Beef & Broccoli",        category: "Dinner",    calories: 510, protein: 42, carbs: 28, fat: 24 },
  { id: "tofu-curry",       name: "Tofu Coconut Curry",          category: "Dinner",    calories: 470, protein: 22, carbs: 44, fat: 24 },
  { id: "shrimp-pasta",     name: "Shrimp Zucchini Pasta",       category: "Dinner",    calories: 430, protein: 32, carbs: 36, fat: 16 },
  { id: "almonds",          name: "Handful of Almonds",          category: "Snack",     calories: 170, protein: 6,  carbs: 6,  fat: 15 },
  { id: "apple-pb",         name: "Apple with Peanut Butter",    category: "Snack",     calories: 210, protein: 7,  carbs: 26, fat: 11 },
  { id: "cottage-cheese",   name: "Cottage Cheese & Fruit",      category: "Snack",     calories: 180, protein: 22, carbs: 14, fat: 4 },
  { id: "protein-bar",      name: "Protein Bar",                 category: "Snack",     calories: 220, protein: 20, carbs: 24, fat: 7 },
  { id: "hummus-veg",       name: "Veggie Sticks & Hummus",      category: "Snack",     calories: 150, protein: 6,  carbs: 18, fat: 7 },
];

// Order used when sorting meals within a day.
const MEAL_CATEGORIES = ["Breakfast", "Lunch", "Dinner", "Snack"];

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
