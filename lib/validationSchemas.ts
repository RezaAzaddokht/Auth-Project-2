import { z } from 'zod';

export const loginSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^09\d{9}$/, 'Please enter a valid Iranian mobile number (09xxxxxxxxx)')
    .length(11, 'Phone number must be exactly 11 digits'),
});

export type LoginFormData = z.infer<typeof loginSchema>;