import { describe, expect, it } from 'vitest';
import {
    LIMITS,
    sanitiseContactForm,
    validateContactForm,
    validateField,
} from './validation';

const validForm = {
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    subject: 'Internship',
    message: 'Hi Kieron, I would love to talk about a role.',
};

describe('validateField', () => {
    it('requires every field', () => {
        expect(validateField('name', '')).toBe('Please enter your name.');
        expect(validateField('email', '   ')).toBe('Please enter your email address.');
        expect(validateField('subject', '')).toBe('Please add a subject.');
        expect(validateField('message', '')).toBe('Please write a message.');
    });

    it('checks minimum lengths', () => {
        expect(validateField('name', 'A')).toBe('Your name should be at least 2 characters.');
        expect(validateField('message', 'Too short')).toBe(
            'Your message should be at least 20 characters.',
        );
    });

    it('rejects badly formatted emails and accepts valid ones', () => {
        expect(validateField('email', 'not-an-email')).toMatch(/valid email/);
        expect(validateField('email', 'ada@example')).toMatch(/valid email/);
        expect(validateField('email', 'ada@example.com')).toBeUndefined();
    });

    it('rejects values over the length limit', () => {
        expect(validateField('subject', 'x'.repeat(LIMITS.subject + 1))).toBe(
            `Please keep this under ${LIMITS.subject} characters.`,
        );
    });
});

describe('validateContactForm', () => {
    it('returns an error for every empty field', () => {
        const errors = validateContactForm({ name: '', email: '', subject: '', message: '' });

        expect(Object.keys(errors)).toEqual(['name', 'email', 'subject', 'message']);
    });

    it('returns no errors for a valid form', () => {
        expect(validateContactForm(validForm)).toEqual({});
    });
});

describe('sanitiseContactForm', () => {
    it('trims, collapses extra spaces and removes control characters', () => {
        const result = sanitiseContactForm({
            name: '  Ada \u0007  Lovelace  ',
            email: ' ada@example.com\u0000 ',
            subject: 'Hello\tthere',
            message: 'Line one\nLine two\u0008',
        });

        expect(result).toEqual({
            name: 'Ada Lovelace',
            email: 'ada@example.com',
            subject: 'Hellothere',
            message: 'Line one\nLine two',
        });
    });
});