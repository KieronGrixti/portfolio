import { useState, type ComponentProps } from 'react';
import { expect, fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import TextField from './TextField';

// TextField is controlled (its parent owns the value), so stories wrap it with a little state
const ControlledTextField = (props: ComponentProps<typeof TextField>) => {
    const [value, setValue] = useState(props.value);
    return (
        <TextField
            {...props}
            value={value}
            onChange={(newValue) => {
                setValue(newValue);
                props.onChange(newValue);
            }}
        />
    );
};

const meta = preview.meta({
    title: 'Components/TextField',
    component: TextField,
    tags: ['autodocs'],
    args: {
        id: 'story-name',
        label: 'Name',
        value: '',
        onChange: fn(),
    },
    render: (args) => <ControlledTextField {...args} />,
    decorators: [
        (Story) => (
            <div style={{ width: '100%', maxWidth: 360 }}>
                <Story />
            </div>
        ),
    ],
});

// ── States ──────────────────────────────────────────
export const Default = meta.story({
    // Also a test: typing updates the field and reports each change
    play: async ({ canvas, userEvent, args }) => {
        const input = canvas.getByLabelText('Name');
        await userEvent.type(input, 'Ada');
        await expect(input).toHaveValue('Ada');
        await expect(args.onChange).toHaveBeenCalledTimes(3);
    },
});

export const Filled = meta.story({
    args: { value: 'Ada Lovelace' },
});

export const WithError = meta.story({
    name: 'With error',
    args: {
        id: 'story-email',
        label: 'Email',
        type: 'email',
        value: 'not-an-email',
        error: 'Please enter a valid email address, e.g. name@example.com.',
    },
    // The error is announced by screen readers: the field is invalid and described by the message
    play: async ({ canvas }) => {
        const input = canvas.getByLabelText('Email');
        await expect(input).toHaveAttribute('aria-invalid', 'true');
        await expect(input).toHaveAccessibleDescription(
            'Please enter a valid email address, e.g. name@example.com.',
        );
    },
});

export const Multiline = meta.story({
    name: 'Multiline (message)',
    args: { id: 'story-message', label: 'Message', multiline: true },
});

export const Hover = meta.story({
    parameters: { pseudo: { hover: ['input'] } },
});

export const Focus = meta.story({
    name: 'Focus (keyboard)',
    parameters: { pseudo: { focusVisible: ['input'] } },
});

// ── Viewports ───────────────────────────────────────
export const OnPhone = meta.story({
    name: 'On a phone',
    args: { id: 'story-message-phone', label: 'Message', multiline: true },
    parameters: { layout: 'padded' },
    globals: { viewport: { value: 'mobile1', isRotated: false } },
});
