import SkipLink from './components/SkipLink/SkipLink';

const App: React.FC = () => {
    return (
        <>
            <SkipLink />
            <main id="main" tabIndex={-1} className="container">
                <h1>Kieron Grixti</h1>
                <p>Portfolio under construction.</p>
            </main>
        </>
    );
};

export default App;