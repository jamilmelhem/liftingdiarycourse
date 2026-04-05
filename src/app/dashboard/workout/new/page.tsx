import { NewWorkoutForm } from "./_components/new-workout-form";

export default function NewWorkoutPage() {
  return (
    <div className="container mx-auto max-w-4xl p-6 space-y-6">
      <h1 className="text-2xl font-bold">Create Workout</h1>
      <NewWorkoutForm />
    </div>
  );
}
