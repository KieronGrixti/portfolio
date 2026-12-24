import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import useApplyTheme from './features/theme/useApplyTheme';

const App: React.FC = () => {
    useApplyTheme();
    return <RouterProvider router={router} />;
};

export default App;
