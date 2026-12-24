import { screen, within } from '@testing-library/react';
import { useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../test/test-utils';
import Navbar from './Navbar';

// Shows the router's current path, so tests can check where a click navigated to
const LocationDisplay = () => <p data-testid="location">{useLocation().pathname}</p>;

const renderNavbar = (route = '/') =>
    renderWithProviders(
        <>
            <Navbar />
            <LocationDisplay />
        </>,
        { route },
    );

const getMainNav = () => screen.getByRole('navigation', { name: 'Main' });
const getMenuButton = () => screen.getByRole('button', { name: 'Open menu' });
const queryMenu = () => screen.queryByRole('dialog', { name: 'Menu' });

describe('Navbar', () => {
    it('links to every page', () => {
        renderNavbar();
        const nav = within(getMainNav());

        expect(nav.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
        expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
        expect(nav.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/projects');
        expect(nav.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    });

    it('marks the current page with aria-current', () => {
        renderNavbar('/about');
        const nav = within(getMainNav());

        expect(nav.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
        expect(nav.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    });

    it('keeps Projects marked as current on a project detail page', () => {
        renderNavbar('/projects/hot-wheels-store');

        expect(within(getMainNav()).getByRole('link', { name: 'Projects' })).toHaveAttribute(
            'aria-current',
            'page',
        );
    });

    it('opens the phone menu and moves focus into it', async () => {
        const { user } = renderNavbar();
        expect(queryMenu()).not.toBeInTheDocument();
        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'false');

        await user.click(getMenuButton());

        expect(queryMenu()).toBeInTheDocument();
        expect(getMenuButton()).toHaveAttribute('aria-expanded', 'true');
        expect(screen.getByRole('button', { name: 'Close menu' })).toHaveFocus();
        expect(document.body.style.overflow).toBe('hidden'); // page behind can't scroll
    });

    it('closes with the close button and returns focus to the menu button', async () => {
        const { user } = renderNavbar();
        await user.click(getMenuButton());

        await user.click(screen.getByRole('button', { name: 'Close menu' }));

        expect(queryMenu()).not.toBeInTheDocument();
        expect(getMenuButton()).toHaveFocus();
        expect(document.body.style.overflow).toBe('');
    });

    it('closes with Escape and returns focus to the menu button', async () => {
        const { user } = renderNavbar();
        await user.click(getMenuButton());

        await user.keyboard('{Escape}');

        expect(queryMenu()).not.toBeInTheDocument();
        expect(getMenuButton()).toHaveFocus();
    });

    it('navigates and closes the menu when a link is chosen', async () => {
        const { user } = renderNavbar();
        await user.click(getMenuButton());

        await user.click(within(queryMenu()!).getByRole('link', { name: /Contact/ }));

        expect(screen.getByTestId('location')).toHaveTextContent('/contact');
        expect(queryMenu()).not.toBeInTheDocument();
    });

    it('traps keyboard focus inside the open menu', async () => {
        const { user } = renderNavbar();
        await user.click(getMenuButton());
        const menu = within(queryMenu()!);
        const firstItem = menu.getByRole('link', { name: /Kieron Grixti/ }); // the logo
        const lastItem = menu.getByRole('link', { name: /Download resume/ });

        // Shift+Tab from the first item wraps round to the last
        firstItem.focus();
        await user.tab({ shift: true });
        expect(lastItem).toHaveFocus();

        // Tab from the last item wraps back to the first (never escaping to the page behind)
        await user.tab();
        expect(firstItem).toHaveFocus();
    });
});
