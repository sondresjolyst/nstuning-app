import { describe, it, expect } from 'vitest';
import { contactSchema } from '@/lib/validation';

describe('contactSchema', () => {
    it('accepts a minimal enquiry', () => {
        const result = contactSchema.safeParse({ name: 'Ola', email: 'ola@kunde.no', message: 'Hei' });
        expect(result.success).toBe(true);
    });

    it('requires a message', () => {
        const result = contactSchema.safeParse({ name: 'Ola', email: 'ola@kunde.no', message: '' });
        expect(result.success).toBe(false);
    });
});
