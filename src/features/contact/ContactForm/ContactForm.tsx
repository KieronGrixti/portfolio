import { useState } from 'react';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import Button from '../../../components/Button/Button';
import TextField from '../../../components/TextField/TextField';
import type { ContactFormValues } from '../../../types/contact';
import type { RequestStatus } from '../../../types/requestStatus';
import { CONTACT_LINKS } from '../contactContent';
import {
    LIMITS,
    sanitiseContactForm,
    validateContactForm,
    validateField,
    type ContactErrors,
} from '../validation';
import styles from './ContactForm.module.css';

interface ContactFormProps {
    values: ContactFormValues;
    status: RequestStatus;
    errorMessage: string | null;
    onFieldChange: (field: keyof ContactFormValues, value: string) => void;
    onSubmit: (values: ContactFormValues) => void;
    onStatusReset: () => void;
}

const FIELD_ORDER: (keyof ContactFormValues)[] = ['name', 'email', 'subject', 'message'];

/*
 * PRESENTATIONAL form: values and submit status come from Redux via props;
 * validation errors and the honeypot are local UI state (useState).
 */
const ContactForm: React.FC<ContactFormProps> = ({
    values,
    status,
    errorMessage,
    onFieldChange,
    onSubmit,
    onStatusReset,
}) => {
    const [errors, setErrors] = useState<ContactErrors>({});
    const [honeypot, setHoneypot] = useState('');
    const isSending = status === 'loading';

    const handleChange = (field: keyof ContactFormValues, value: string) => {
        onFieldChange(field, value);
        // Once a field has an error, re-check it live so the error clears as soon as it's fixed
        if (errors[field]) {
            setErrors((previous) => ({ ...previous, [field]: validateField(field, value) }));
        }
        // Typing again after a success/failure hides the old banner
        if (status === 'succeeded' || status === 'failed') onStatusReset();
    };

    // Validate a field when the visitor leaves it (not while they're still typing)
    const handleBlur = (field: keyof ContactFormValues) => {
        setErrors((previous) => ({ ...previous, [field]: validateField(field, values[field]) }));
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // Honeypot: real people never see or fill this field; bots usually do
        if (honeypot) return;

        const cleanValues = sanitiseContactForm(values);
        const newErrors = validateContactForm(cleanValues);
        setErrors(newErrors);

        const firstInvalid = FIELD_ORDER.find((field) => newErrors[field]);
        if (firstInvalid) {
            // Move keyboard / screen reader focus straight to the first problem
            document.getElementById(`contact-${firstInvalid}`)?.focus();
            return;
        }

        onSubmit(cleanValues);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate aria-busy={isSending}>
            <h2 className={styles.title}>Send a message</h2>

            {status === 'succeeded' && (
                <div className={styles.success} role="status">
                    <CheckRoundedIcon fontSize="small" />
                    <span>Thanks! Your message was sent. I'll reply soon.</span>
                </div>
            )}

            {status === 'failed' && (
                <div className={styles.failure} role="alert">
                    <ErrorOutlineRoundedIcon fontSize="small" />
                    <span>
                        <strong>Your message couldn't be sent.</strong> Nothing you typed was lost.
                        Please try again, or email me at{' '}
                        <a href={`mailto:${CONTACT_LINKS.email}`}>{CONTACT_LINKS.email}</a>.
                        {errorMessage && <span className={styles.detail}>{errorMessage}</span>}
                    </span>
                </div>
            )}

            <div className={styles.row}>
                <TextField
                    id="contact-name"
                    label="Name"
                    value={values.name}
                    onChange={(value) => handleChange('name', value)}
                    onBlur={() => handleBlur('name')}
                    error={errors.name}
                    autoComplete="name"
                    maxLength={LIMITS.name}
                />
                <TextField
                    id="contact-email"
                    label="Email"
                    type="email"
                    value={values.email}
                    onChange={(value) => handleChange('email', value)}
                    onBlur={() => handleBlur('email')}
                    error={errors.email}
                    autoComplete="email"
                    maxLength={LIMITS.email}
                />
            </div>

            <TextField
                id="contact-subject"
                label="Subject"
                value={values.subject}
                onChange={(value) => handleChange('subject', value)}
                onBlur={() => handleBlur('subject')}
                error={errors.subject}
                maxLength={LIMITS.subject}
            />

            <TextField
                id="contact-message"
                label="Message"
                multiline
                value={values.message}
                onChange={(value) => handleChange('message', value)}
                onBlur={() => handleBlur('message')}
                error={errors.message}
                maxLength={LIMITS.message}
            />

            {/* Honeypot: hidden from people (visually, from Tab and from screen readers) */}
            <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                />
            </div>

            <Button type="submit" size="lg" fullWidth disabled={isSending}>
                {isSending ? 'Sending…' : 'Send message'}
            </Button>
            <p className={styles.note}>All fields are required.</p>
        </form>
    );
};

export default ContactForm;
