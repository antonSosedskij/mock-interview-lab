import { z } from 'zod';

export const RegisterSchema = z.object({
    email: z.string().trim().toLowerCase().email(),
    password: z.string().min(12),
})

export type Register = z.infer<typeof RegisterSchema>;