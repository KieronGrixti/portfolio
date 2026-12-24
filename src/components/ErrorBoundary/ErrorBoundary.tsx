import { Component, type ErrorInfo, type ReactNode } from 'react';
import ErrorFallback from '../../features/errors/ErrorFallback';

interface ErrorBoundaryProps {
    children: ReactNode;
}

interface ErrorBoundaryState {
    error: Error | null;
}

/*
 * React error boundaries must be class components: there is no hook equivalent
 * of getDerivedStateFromError / componentDidCatch.
 *
 * Wrapped around the lazy-loaded pages in Layout, so a crash or a failed chunk
 * download replaces only the page area. Navbar and footer keep working.
 */
class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = { error: null };

    // Runs during rendering: switch to the fallback UI on the next render
    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { error };
    }

    // Runs after: the place to log errors (a real app might send them to a monitoring service)
    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('Page failed to render:', error, info.componentStack);
    }

    render() {
        if (this.state.error) {
            return (
                <div className="page">
                    <ErrorFallback error={this.state.error} />
                </div>
            );
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
