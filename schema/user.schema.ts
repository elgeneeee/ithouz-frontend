import { z } from 'zod'

export const userSchema = z.object({
  name: z.string().min(2).max(50),
  dob: z.date(),
  email: z.string().email(),
  password: z.string().min(8).max(50),
})
