import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import Button from './Button';

const meta = preview.meta({
    title: 'Components/Button',
    component: Button,
    tags: ['autodocs'],
    args: {
        children: 'View project',
        variant: 'primary',
        size: 'md',
    },
    argTypes: {
        variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
        size: { control: 'inline-radio', options: ['md', 'lg'] },
        startIcon: { control: false },
        endIcon: { control: false },
    },
});

// ── Variants and props ──────────────────────────────
export const Primary = meta.story({});

// Click test: a plain button with a spy, so TypeScript knows onClick is valid here
const handleClick = fn();

export const ClickCallsOnClick = meta.story({
    name: 'Click (calls onClick)',
    render: () => <Button onClick={handleClick}>View project</Button>,
    play: async ({ canvas, userEvent }) => {
        handleClick.mockClear(); // reset if the story re-runs
        await userEvent.click(canvas.getByRole('button'));
        await expect(handleClick).toHaveBeenCalledOnce();
    },
});

export const Secondary = meta.story({
    args: { variant: 'secondary', children: 'View all projects' },
});

export const Large = meta.story({
    args: { size: 'lg', children: 'Get in touch' },
});

export const WithArrowIcon = meta.story({
    args: { endIcon: <ArrowForwardRoundedIcon fontSize="small" /> },
});

export const WithStartIcon = meta.story({
    args: {
        variant: 'secondary',
        startIcon: <DownloadRoundedIcon fontSize="small" />,
        children: 'Download resume',
    },
});

export const AsPageLink = meta.story({
    name: 'As a page link (React Router)',
    args: { to: '/projects', children: 'Browse projects' },
});

// ── Interaction states ──────────────────────────────
export const Hover = meta.story({
    args: { endIcon: <ArrowForwardRoundedIcon fontSize="small" /> },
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

export const Disabled = meta.story({
    args: { disabled: true },
});

export const Loading = meta.story({
    name: 'Loading (as used by the contact form)',
    args: { size: 'lg', disabled: true, children: 'Sending…' },
});

// ── Viewports ───────────────────────────────────────
export const FullWidthOnPhone = meta.story({
    name: 'Full width on a phone',
    args: { size: 'lg', fullWidth: true, children: 'Send message' },
    parameters: { layout: 'padded' },
    globals: { viewport: { value: 'mobile1', isRotated: false } },
});
