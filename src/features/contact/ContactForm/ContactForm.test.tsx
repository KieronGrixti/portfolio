import { act, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../test/test-utils';
import { sendContactMessage } from '../../../api/contactApi';
import ContactPage from '../ContactPage';

// Replace the real network call with a mock the tests control
// (no real emails are sent through Formspree while testing)
vi.mock('../../../api/contactApi', () => ({
    sendContactMessage: vi.fn(),
}));
const mockSend = vi.mocked(sendContactMessage);

const getField = (label: string) => screen.getByLabelText(label);
const getSendButton = () => screen.getByRole('button', { name: 'Send message' });

// Fills in a valid form (with extra spaces, to check they're cleaned before sending)
const fillValidForm = async (user: ReturnType<typeof renderWithProviders>['user']) => {
    await user.type(getField('Name'), '  Ada   Lovelace ');
    await user.type(getField('Email'), 'ada@example.com');
    await user.type(getField('Subject'), 'Internship');
    await user.type(getField('Message'), 'Hi Kieron, I would love to talk about a role.');
};

describe('ContactForm', () => {
    beforeEach(() => {
        mockSend.mockReset();
    });

    it('shows an error for every field and focuses the first one when submitted empty', async () => {
        const { user } = renderWithProviders(<ContactPage />);

        await user.click(getSendButton());

        expect(screen.getByText('Please enter your name.')).toBeInTheDocument();
        expect(screen.getByText('Please enter your email address.')).toBeInTheDocument();
        expect(screen.getByText('Please add a subject.')).toBeInTheDocument();
        expect(screen.getByText('Please write a message.')).toBeInTheDocument();

        // Accessible errors: marked invalid, linked to the field, focus moved to the first problem
        expect(getField('Name')).toHaveAttribute('aria-invalid', 'true');
        expect(getField('Name')).toHaveAccessibleDescription('Please enter your name.');
        expect(getField('Name')).toHaveFocus();

        expect(mockSend).not.toHaveBeenCalled();
    });

    it('shows an error for an invalid email when leaving the field', async () => {
        const { user } = renderWithProviders(<ContactPage />);

        await user.type(getField('Email'), 'not-an-email');
        await user.tab(); // leave the field (blur)

        expect(
            screen.getByText('Please enter a valid email address, e.g. name@example.com.'),
        ).toBeInTheDocument();
    });

    it('clears an error as soon as the field is fixed', async () => {
        const { user } = renderWithProviders(<ContactPage />);

        await user.click(getSendButton());
        expect(screen.getByText('Please enter your name.')).toBeInTheDocument();

        await user.type(getField('Name'), 'Ada');

        expect(screen.queryByText('Please enter your name.')).not.toBeInTheDocument();
        expect(getField('Name')).not.toHaveAttribute('aria-invalid');
    });

    it('shows "Sending…" while sending, then a success message and an empty form', async () => {
        // Keep the request "in flight" until the test decides to finish it
        let finishSending!: () => void;
        mockSend.mockImplementation(
            () => new Promise<void>((resolve) => (finishSending = resolve)),
        );
        const { user } = renderWithProviders(<ContactPage />);

        await fillValidForm(user);
        await user.click(getSendButton());

        // Loading state: button disabled with a new label
        expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();

        // Values were sanitised (extra spaces removed) before being sent
        expect(mockSend).toHaveBeenCalledWith({
            name: 'Ada Lovelace',
            email: 'ada@example.com',
            subject: 'Internship',
            message: 'Hi Kieron, I would love to talk about a role.',
        });

        await act(async () => finishSending());

        expect(screen.getByRole('status')).toHaveTextContent('Your message was sent');
        expect(getField('Name')).toHaveValue('');
        expect(getSendButton()).toBeEnabled();
    });

    it('shows an error message and keeps what was typed when sending fails', async () => {
        mockSend.mockRejectedValue(new Error('Network down'));
        const { user } = renderWithProviders(<ContactPage />);

        await fillValidForm(user);
        await user.click(getSendButton());

        const alert = await screen.findByRole('alert');
        expect(alert).toHaveTextContent("Your message couldn't be sent.");
        expect(alert).toHaveTextContent('Network down');

        // Nothing the visitor typed is lost
        expect(getField('Email')).toHaveValue('ada@example.com');
        expect(getField('Message')).toHaveValue('Hi Kieron, I would love to talk about a role.');
    });

    it('silently ignores the submission when the hidden honeypot field is filled (bots)', async () => {
        const { user } = renderWithProviders(<ContactPage />);

        await fillValidForm(user);
        await user.type(screen.getByLabelText('Leave this field empty'), 'spam-bot');
        await user.click(getSendButton());

        expect(mockSend).not.toHaveBeenCalled();
    });
});
