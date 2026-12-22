import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Button from '../../components/Button/Button';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Tag from '../../components/Tag/Tag';

const HomePage: React.FC = () => {
    return (
        <>
            <SectionHeading
                eyebrow="01 / selected work"
                title="Featured projects"
                description="Testing the shared components."
                action={<Button to="/projects" variant="secondary">All projects</Button>}
            />
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <Button to="/projects" size="lg" endIcon={<ArrowForwardRoundedIcon fontSize="small" />}>
                    View projects
                </Button>
                <Button href="mailto:test@example.com" variant="secondary" size="lg">
                    Email me
                </Button>
                <Button onClick={() => alert('clicked')}>A real button</Button>
                <Button disabled>Disabled</Button>
            </div>
            <p style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}>
                <Tag>React</Tag>
                <Tag>TypeScript</Tag>
                <Tag>Figma</Tag>
            </p>
        </>
    );
};

export default HomePage;