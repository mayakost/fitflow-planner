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

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Motivational messages shown on the planner homescreen. Pure data — the app
// picks one per day so the message stays consistent through the day.
const MOTIVATIONAL_MESSAGES = [
  "Every rep counts — show up for yourself today. 💪",
  "Small steps every day add up to big results.",
  "The only bad workout is the one you didn't do.",
  "Discipline beats motivation. Plan it, then crush it.",
  "Stronger than yesterday, one set at a time.",
  "Your future self will thank you for today's effort.",
  "Progress, not perfection. Keep moving forward.",
  "Sweat now, shine later. You've got this!",
  "Consistency is the key that unlocks results.",
  "Train hard, rest well, repeat. Balance wins.",
  "You don't have to be great to start, but you have to start.",
  "Make today's workout your reason to be proud tonight.",
];
