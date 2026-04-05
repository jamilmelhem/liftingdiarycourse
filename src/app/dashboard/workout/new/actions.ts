"use server";

import { z } from "zod";
import { auth } from "@clerk/nextjs/server";
import { createWorkout } from "@/data/workouts";

const CreateWorkoutSchema = z.object({
  name: z.string().max(100).optional(),
  startedAt: z.coerce.date(),
});

export async function createWorkoutAction(name: string, startedAt: Date) {
  const { name: validatedName, startedAt: validatedDate } = CreateWorkoutSchema.parse({
    name: name || undefined,
    startedAt,
  });

  const { userId } = await auth();
  const workout = await createWorkout(validatedName, validatedDate, userId!);

  return workout.id;
}
