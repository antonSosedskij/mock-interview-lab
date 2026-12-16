import { z } from "zod";

export const GradeSchema = z.enum(["junior", "middle", "senior"]);
export type Grade = z.infer<typeof GradeSchema>;

export const CreateSessionSchema = z.object({
  grade: GradeSchema,
  topics: z.array(z.string()).min(1),
  durationMin: z.number().int().min(5).max(90),
});
export type CreateSession = z.infer<typeof CreateSessionSchema>;
