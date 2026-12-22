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

function expectSignInOnly(nav: HTMLElement) {
    expect(within(nav).getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/login');
    expect(within(nav).queryByText(/create account|sign up|register/i)).toBeNull();
    expect(nav.querySelector('a[href="/register"]')).toBeNull();
}

describe('navbar when signed out', () => {
    it('offers sign in and no way to create an account on desktop', () => {
        render(<Navbar />);

        expectSignInOnly(screen.getByRole('navigation', { name: 'Main' }));
    });

    it('offers sign in and no way to create an account in the mobile menu', async () => {
        render(<Navbar />);
        expect(screen.queryByRole('navigation', { name: 'Mobile' })).toBeNull();

        await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));

        expectSignInOnly(screen.getByRole('navigation', { name: 'Mobile' }));
    });
});
