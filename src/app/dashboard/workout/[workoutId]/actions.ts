"use server";

import { z } from "zod";
import { auth } from "@clerk/nextjs/server";
import { updateWorkout } from "@/data/workouts";

const UpdateWorkoutSchema = z.object({
  workoutId: z.number().int().positive(),
  name: z.string().max(100).optional(),
  startedAt: z.coerce.date(),
});

export async function updateWorkoutAction(
  workoutId: number,
  name: string,
  startedAt: Date
) {
  const {
    workoutId: validatedId,
    name: validatedName,
    startedAt: validatedDate,
  } = UpdateWorkoutSchema.parse({ workoutId, name: name || undefined, startedAt });

  const { userId } = await auth();
  await updateWorkout(validatedId, userId!, validatedName ?? null, validatedDate);
}
