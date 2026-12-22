import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div className="page">
            <h1>Page not found</h1>
            <Link to="/">Back to home</Link>
        </div>
    );
};

export default NotFoundPage;