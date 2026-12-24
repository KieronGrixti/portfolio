import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'md' | 'lg';

interface ButtonBaseProps {
    variant?: ButtonVariant;
    size?: ButtonSize;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    fullWidth?: boolean;
    className?: string;
    children: ReactNode;
}

// A real <button> (actions, form submit)
type ButtonAsButton = ButtonBaseProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
        to?: undefined;
        href?: undefined;
    };

// An internal page link (React Router)
type ButtonAsRouterLink = ButtonBaseProps & {
    to: string;
    href?: undefined;
};

// An external link, download or mailto
type ButtonAsAnchor = ButtonBaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBaseProps> & {
        href: string;
        to?: undefined;
    };

export type ButtonProps = ButtonAsButton | ButtonAsRouterLink | ButtonAsAnchor;

const Button: React.FC<ButtonProps> = (props) => {
    const {
        variant = 'primary',
        size = 'md',
        startIcon,
        endIcon,
        fullWidth = false,
        className,
        children,
    } = props;

    const classes = [
        styles.button,
        styles[variant],
        styles[size],
        fullWidth ? styles.fullWidth : '',
        className ?? '',
    ]
        .filter(Boolean)
        .join(' ');

    const content = (
        <>
            {startIcon}
            <span>{children}</span>
            {endIcon && <span className={styles.endIcon}>{endIcon}</span>}
        </>
    );

    if (props.to !== undefined) {
        return (
            <Link to={props.to} className={classes}>
                {content}
            </Link>
        );
    }

    if (props.href !== undefined) {
        // Pull out our own props so only valid <a> attributes reach the DOM
        const {
            variant: _variant,
            size: _size,
            startIcon: _startIcon,
            endIcon: _endIcon,
            fullWidth: _fullWidth,
            className: _className,
            children: _children,
            to: _to,
            ...anchorProps
        } = props;
        return (
            <a {...anchorProps} className={classes}>
                {content}
            </a>
        );
    }

    const {
        variant: _variant,
        size: _size,
        startIcon: _startIcon,
        endIcon: _endIcon,
        fullWidth: _fullWidth,
        className: _className,
        children: _children,
        to: _to,
        href: _href,
        type = 'button', // safe default: buttons inside forms don't submit by accident
        ...buttonProps
    } = props;
    return (
        <button {...buttonProps} type={type} className={classes}>
            {content}
        </button>
    );
};

export default Button;
