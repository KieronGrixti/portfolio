import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { submitContact, submissionReset } from './contactSlice';

// TEMPORARY test harness for the submitContact thunk; the real form comes later in Phase 4.
const ContactPage: React.FC = () => {
    const dispatch = useAppDispatch();
    const { status, error } = useAppSelector((state) => state.contact);

    const sendTest = () => {
        dispatch(
            submitContact({
                name: 'Test',
                email: 'test@example.com',
                subject: 'Thunk test',
                message: 'Testing the submitContact thunk.',
            }),
        );
    };

    return (
        <div className="page">
            <h1>Contact</h1>
            <p>Status: {status}</p>
            {error && <p role="alert">Error: {error}</p>}
            <button type="button" onClick={sendTest} disabled={status === 'loading'}>
                Send test message
            </button>{' '}
            <button type="button" onClick={() => dispatch(submissionReset())}>
                Reset
            </button>
        </div>
    );
};

export default ContactPage;