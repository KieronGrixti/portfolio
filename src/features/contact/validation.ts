import type { ContactFormValues } from '../../types/contact';

export type ContactErrors = Partial<Record<keyof ContactFormValues, string>>;

// Length limits: stop huge or junk submissions (also enforced with maxLength on the inputs)
export const LIMITS: Record<keyof ContactFormValues, number> = {
    name: 80,
    email: 254,
    subject: 120,
    message: 2000,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/*
 * SANITISATION (Task 4): remove invisible control characters that can break
 * emails or hide content. Newlines are kept in the message only.
 * (Rendering is safe anyway: React escapes text, and we never use dangerouslySetInnerHTML.)
 */
const removeControlChars = (text: string, keepNewlines: boolean): string =>
    Array.from(text)
        .filter((char) => {
            const code = char.charCodeAt(0);
            if (keepNewlines && (code === 10 || code === 13)) return true;
            return code >= 32 && code !== 127;
        })
        .join('');

export const sanitiseContactForm = (values: ContactFormValues): ContactFormValues => ({
    name: removeControlChars(values.name, false).replace(/\s+/g, ' ').trim(),
    email: removeControlChars(values.email, false).trim(),
    subject: removeControlChars(values.subject, false).replace(/\s+/g, ' ').trim(),
    message: removeControlChars(values.message, true).trim(),
});

// VALIDATION: returns an error message, or undefined if the value is fine
export const validateField = (
    field: keyof ContactFormValues,
    rawValue: string,
): string | undefined => {
    const value = rawValue.trim();

    switch (field) {
        case 'name':
            if (value.length === 0) return 'Please enter your name.';
            if (value.length < 2) return 'Your name should be at least 2 characters.';
            break;
        case 'email':
            if (value.length === 0) return 'Please enter your email address.';
            if (!EMAIL_PATTERN.test(value))
                return 'Please enter a valid email address, e.g. name@example.com.';
            break;
        case 'subject':
            if (value.length === 0) return 'Please add a subject.';
            break;
        case 'message':
            if (value.length === 0) return 'Please write a message.';
            if (value.length < 20) return 'Your message should be at least 20 characters.';
            break;
    }

    if (value.length > LIMITS[field]) {
        return `Please keep this under ${LIMITS[field]} characters.`;
    }
    return undefined;
};

export const validateContactForm = (values: ContactFormValues): ContactErrors => {
    const errors: ContactErrors = {};
    (Object.keys(values) as (keyof ContactFormValues)[]).forEach((field) => {
        const error = validateField(field, values[field]);
        if (error) errors[field] = error;
    });
    return errors;
};
