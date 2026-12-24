// Lifecycle of any async request kept in Redux (projects fetch, contact form submit)
export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';
