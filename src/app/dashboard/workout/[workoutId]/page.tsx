import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { getWorkout } from "@/data/workouts";
import { EditWorkoutForm } from "./_components/edit-workout-form";

interface EditWorkoutPageProps {
  params: Promise<{ workoutId: string }>;
}

export default async function EditWorkoutPage({ params }: EditWorkoutPageProps) {
  const { workoutId } = await params;
  const { userId } = await auth();

  const workout = await getWorkout(Number(workoutId), userId!);
  if (!workout) notFound();

  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">Edit Workout</h1>
      <EditWorkoutForm
        workoutId={workout.id}
        initialName={workout.name}
        initialStartedAt={workout.startedAt}
      />
    </div>
  );
}
