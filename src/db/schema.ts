import { integer, numeric, pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";

export const exercises = pgTable("exercises", {
  id: serial().primaryKey(),
  name: varchar({ length: 255 }).notNull().unique(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp().defaultNow().notNull(),
});

export const workouts = pgTable("workouts", {
  id: serial().primaryKey(),
  userId: varchar({ length: 255 }).notNull(),
  name: varchar({ length: 255 }),
  startedAt: timestamp().defaultNow().notNull(),
  completedAt: timestamp(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const workoutExercises = pgTable("workout_exercises", {
  id: serial().primaryKey(),
  workoutId: integer()
    .notNull()
    .references(() => workouts.id, { onDelete: "cascade" }),
  exerciseId: integer()
    .notNull()
    .references(() => exercises.id),
  order: integer().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const sets = pgTable("sets", {
  id: serial().primaryKey(),
  workoutExerciseId: integer()
    .notNull()
    .references(() => workoutExercises.id, { onDelete: "cascade" }),
  setNumber: integer().notNull(),
  reps: integer(),
  weight: numeric({ precision: 6, scale: 2 }),
  createdAt: timestamp().defaultNow().notNull(),
});

export type Exercise = typeof exercises.$inferSelect;
export type InsertExercise = typeof exercises.$inferInsert;

export type Workout = typeof workouts.$inferSelect;
export type InsertWorkout = typeof workouts.$inferInsert;

export type WorkoutExercise = typeof workoutExercises.$inferSelect;
export type InsertWorkoutExercise = typeof workoutExercises.$inferInsert;

export type Set = typeof sets.$inferSelect;
export type InsertSet = typeof sets.$inferInsert;
