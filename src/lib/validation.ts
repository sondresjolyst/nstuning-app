import { z } from 'zod';

export const contactSchema = z.object({
    name: z.string().min(1, 'Name is required').max(120),
    email: z.string().email('Enter a valid email'),
    phone: z.string().max(30).optional().or(z.literal('')),
    car: z.string().max(160).optional().or(z.literal('')),
    message: z.string().min(1, 'Message is required').max(4000),
});

export type ContactInput = z.infer<typeof contactSchema>;
