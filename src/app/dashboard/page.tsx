import { auth } from "@clerk/nextjs/server";
import { getWorkoutsForUser } from "@/data/workouts";
import { WorkoutCalendar } from "./_components/workout-calendar";

export default async function DashboardPage() {
  const { userId } = await auth();
  const workouts = await getWorkoutsForUser(userId!);

  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">Workout Dashboard</h1>
      <WorkoutCalendar workouts={workouts} />
    </div>
  );
}
