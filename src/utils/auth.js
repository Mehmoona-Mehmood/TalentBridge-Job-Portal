// Demo-only role helpers (LocalStorage based, not production security).
export const ROLE_USER = 'Job Seeker';
export const ROLE_HR = 'HR Admin';
export const isValidRole = (role) => role === ROLE_USER || role === ROLE_HR;
export const dashboardPathFor = (role) => (role === ROLE_HR ? '/admin' : '/my-applications');
