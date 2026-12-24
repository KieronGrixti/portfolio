import { expect } from 'storybook/test';
import preview from '../../../.storybook/preview';
import StatCard from './StatCard';

const meta = preview.meta({
    title: 'Components/StatCard',
    component: StatCard,
    tags: ['autodocs'],
    args: { value: '6', label: 'Projects' },
});

export const Default = meta.story({
    // The number counts up visually; screen readers always get the real value
    play: async ({ canvas }) => {
        await expect(canvas.getByText('Projects')).toBeVisible();
        await expect(canvas.getAllByText('6').length).toBeGreaterThan(0);
    },
});

export const WithSuffix = meta.story({
    name: 'With a suffix (15+)',
    args: { value: '15+', label: 'Technologies' },
});

export const NonNumeric = meta.story({
    name: 'Non-numeric value (no count-up)',
    args: { value: 'B.Sc.', label: 'In progress' },
});

const STATS = [
    { value: '6', label: 'Projects' },
    { value: '15+', label: 'Technologies' },
    { value: '3', label: 'Years coding' },
];

const StatRow = () => (
    <ul style={{ display: 'flex', gap: '0.75rem', padding: 0, margin: 0, listStyle: 'none' }}>
        {STATS.map((stat) => (
            <li key={stat.label}>
                <StatCard value={stat.value} label={stat.label} />
            </li>
        ))}
    </ul>
);

export const Row = meta.story({
    name: 'Row of stats (as on Home)',
    render: () => <StatRow />,
});

export const RowOnPhone = meta.story({
    name: 'Row on a phone',
    render: () => <StatRow />,
    parameters: { layout: 'padded' },
    globals: { viewport: { value: 'mobile1', isRotated: false } },
});
