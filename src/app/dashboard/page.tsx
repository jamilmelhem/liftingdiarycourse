"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

const mockWorkouts = [
  {
    id: 1,
    date: new Date(2026, 3, 4),
    name: "Push Day",
    exercises: ["Bench Press", "Overhead Press", "Tricep Pushdowns"],
  },
  {
    id: 2,
    date: new Date(2026, 3, 4),
    name: "Accessory Work",
    exercises: ["Lateral Raises", "Chest Flyes"],
  },
  {
    id: 3,
    date: new Date(2026, 3, 2),
    name: "Pull Day",
    exercises: ["Deadlift", "Barbell Rows", "Bicep Curls"],
  },
];

export default function DashboardPage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const workoutsForDate = mockWorkouts.filter(
    (w) =>
      w.date.getFullYear() === selectedDate.getFullYear() &&
      w.date.getMonth() === selectedDate.getMonth() &&
      w.date.getDate() === selectedDate.getDate()
  );

  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="flex flex-col md:flex-row gap-6 items-start">
        <Card>
          <CardContent className="pt-4">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => date && setSelectedDate(date)}
            />
          </CardContent>
        </Card>

        <div className="flex-1 space-y-4">
          <h2 className="text-lg font-semibold">
            Workouts for {format(selectedDate, "do MMM yyyy")}
          </h2>

          {workoutsForDate.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              No workouts logged for this date.
            </p>
          ) : (
            workoutsForDate.map((workout) => (
              <Card key={workout.id}>
                <CardHeader>
                  <CardTitle className="text-base">{workout.name}</CardTitle>
                  <CardDescription>
                    {workout.exercises.length} exercise
                    {workout.exercises.length !== 1 ? "s" : ""}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {workout.exercises.map((exercise) => (
                      <li key={exercise}>• {exercise}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
