import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

vi.mock('next-auth/react', () => ({
    useSession: () => ({ data: null, status: 'unauthenticated' }),
    signOut: vi.fn(),
}));
vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('@sjolystinnovation/app-kit/branding', () => ({ useBranding: () => ({ logoUrl: null }) }));

import Navbar from '@/app/navbar';

describe('navbar when signed out', () => {
    it('offers sign in and no way to create an account', async () => {
        render(<Navbar />);
        await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));

        const navs = screen.getAllByRole('navigation');
        expect(navs).toHaveLength(2);
        for (const nav of navs) {
            expect(within(nav).getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/login');
            expect(within(nav).queryByText(/create account|sign up|register/i)).toBeNull();
        }
        expect(document.querySelector('a[href="/register"]')).toBeNull();
    });
});
