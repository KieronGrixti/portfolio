import { useState } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import FilterChip from './FilterChip';

const meta = preview.meta({
    title: 'Components/FilterChip',
    component: FilterChip,
    tags: ['autodocs'],
    args: {
        label: 'Web',
        count: 3,
        selected: false,
        onClick: fn(),
    },
});

// ── States ──────────────────────────────────────────
export const Default = meta.story({
    play: async ({ canvas, userEvent, args }) => {
        const chip = canvas.getByRole('button', { name: /Web/ });
        await expect(chip).toHaveAttribute('aria-pressed', 'false');
        await userEvent.click(chip);
        await expect(args.onClick).toHaveBeenCalledOnce();
    },
});

export const Selected = meta.story({
    args: { selected: true },
});

export const WithoutCount = meta.story({
    args: { count: undefined, label: 'All' },
});

export const Hover = meta.story({
    parameters: { pseudo: { hover: true } },
});

export const Focus = meta.story({
    name: 'Focus (keyboard)',
    parameters: { pseudo: { focusVisible: ['button'] } },
});

export const Active = meta.story({
    name: 'Active (pressed)',
    parameters: { pseudo: { active: true } },
});

// ── In context: the gallery's filter group ──────────
const OPTIONS = [
    { label: 'All', count: 6 },
    { label: 'Web', count: 3 },
    { label: 'Design', count: 2 },
    { label: 'IoT', count: 1 },
];

// Working example: only one chip is selected at a time, like the Projects page
const ChipGroupDemo = () => {
    const [selected, setSelected] = useState('All');
    return (
        <div
            role="group"
            aria-label="Filter by type"
            style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
        >
            {OPTIONS.map((option) => (
                <FilterChip
                    key={option.label}
                    label={option.label}
                    count={option.count}
                    selected={selected === option.label}
                    onClick={() => setSelected(option.label)}
                />
            ))}
        </div>
    );
};

export const FilterGroup = meta.story({
    name: 'Filter group (interactive)',
    render: () => <ChipGroupDemo />,
    play: async ({ canvas, userEvent }) => {
        const designChip = canvas.getByRole('button', { name: /Design/ });
        await userEvent.click(designChip);
        await expect(designChip).toHaveAttribute('aria-pressed', 'true');
        await expect(canvas.getByRole('button', { name: /All/ })).toHaveAttribute(
            'aria-pressed',
            'false',
        );
    },
});

export const FilterGroupOnPhone = meta.story({
    name: 'Filter group on a phone',
    render: () => <ChipGroupDemo />,
    parameters: { layout: 'padded' },
    globals: { viewport: { value: 'mobile1', isRotated: false } },
});
