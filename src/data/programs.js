import { Dumbbell, Flame, HeartPulse, UserCheck } from "lucide-react";

export const programs = [
  {
    id: "strength",
    title: "Strength",
    icon: Dumbbell,
    for: "Build muscle and power with structured weight training.",
    points: ["Guided lifting", "Form correction", "Progress tracking"],
    level: "All levels",
    duration: "60 min",
    days: "3–4 days/week",
  },
  {
    id: "weight-loss",
    title: "Weight Loss",
    icon: Flame,
    for: "Burn fat with circuit training and regular check-ins.",
    points: ["Circuit training", "Diet guidance", "Weekly check-in"],
    level: "Beginner friendly",
    duration: "50 min",
    days: "4–5 days/week",
  },
  {
    id: "cardio",
    title: "Cardio",
    icon: HeartPulse,
    for: "Improve stamina, heart health and daily energy.",
    points: ["HIIT sessions", "Treadmill and cycling", "Endurance plan"],
    level: "All levels",
    duration: "45 min",
    days: "3–5 days/week",
  },
  {
    id: "personal",
    title: "Personal Training",
    icon: UserCheck,
    for: "One-on-one coaching built around your personal goal.",
    points: ["Personal coach", "Custom workout plan", "Flexible timing"],
    level: "All levels",
    duration: "60 min",
    days: "Flexible",
  },
];