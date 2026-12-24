import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import type { ContactFormValues } from '../../types/contact';
import type { RequestStatus } from '../../types/requestStatus';
import { sendContactMessage } from '../../api/contactApi';

export interface ContactState {
    draft: ContactFormValues; // what's typed so far: survives navigating away and back
    status: RequestStatus;
    error: string | null;
}

export const emptyContactForm: ContactFormValues = {
    name: '',
    email: '',
    subject: '',
    message: '',
};

const initialState: ContactState = {
    draft: emptyContactForm,
    status: 'idle',
    error: null,
};

/*
 * ASYNC THUNK: submits the form and generates
 *   contact/submitContact/pending | fulfilled | rejected
 * `condition` stops a double submit while one is already in progress.
 */
export const submitContact = createAsyncThunk<
    void,
    ContactFormValues,
    { state: RootState; rejectValue: string }
>(
    'contact/submitContact',
    async (values, { rejectWithValue }) => {
        try {
            await sendContactMessage(values);
        } catch (error) {
            return rejectWithValue(
                error instanceof Error
                    ? error.message
                    : 'Something went wrong sending your message',
            );
        }
    },
    {
        condition: (_, { getState }) => getState().contact.status !== 'loading',
    },
);

const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {
        // One action for every field: { field: 'email', value: 'a@b.com' }
        draftFieldChanged(
            state,
            action: PayloadAction<{ field: keyof ContactFormValues; value: string }>,
        ) {
            state.draft[action.payload.field] = action.payload.value;
        },
        // Lets the form go back to "ready" after a success or error message
        submissionReset(state) {
            state.status = 'idle';
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitContact.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(submitContact.fulfilled, (state) => {
                state.status = 'succeeded';
                state.draft = emptyContactForm; // clear the form after a successful send
            })
            .addCase(submitContact.rejected, (state, action) => {
                state.status = 'failed';
                // The draft is kept on failure so nothing the visitor typed is lost
                state.error = action.payload ?? action.error.message ?? 'Unknown error';
            });
    },
});

export const { draftFieldChanged, submissionReset } = contactSlice.actions;

export default contactSlice.reducer;
