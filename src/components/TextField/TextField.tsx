import styles from './TextField.module.css';

interface TextFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: string;
    type?: 'text' | 'email';
    multiline?: boolean;
    rows?: number;
    autoComplete?: string;
    maxLength?: number;
}

/*
 * Controlled input with a visible label and an error message linked to it:
 * - aria-invalid tells screen readers the value is wrong
 * - aria-describedby makes them read the error when the field is focused
 */
const TextField: React.FC<TextFieldProps> = ({
    id,
    label,
    value,
    onChange,
    onBlur,
    error,
    type = 'text',
    multiline = false,
    rows = 6,
    autoComplete,
    maxLength,
}) => {
    const errorId = `${id}-error`;
    const sharedProps = {
        id,
        name: id,
        value,
        onBlur,
        maxLength,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': error ? errorId : undefined,
        className: error ? `${styles.input} ${styles.invalid}` : styles.input,
    };

    return (
        <div className={styles.field}>
            <label htmlFor={id} className={styles.label}>
                {label}
            </label>
            {multiline ? (
                <textarea
                    {...sharedProps}
                    rows={rows}
                    onChange={(event) => onChange(event.target.value)}
                />
            ) : (
                <input
                    {...sharedProps}
                    type={type}
                    autoComplete={autoComplete}
                    onChange={(event) => onChange(event.target.value)}
                />
            )}
            {error && (
                <p id={errorId} className={styles.error}>
                    {error}
                </p>
            )}
        </div>
    );
};

export default TextField;
