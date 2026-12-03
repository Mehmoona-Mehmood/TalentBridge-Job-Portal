import { isValidRole } from './auth';
const APPLICATIONS_KEY = 'talentbridge_applications_v1';
export const USER_KEY = 'talentbridge_user_v1';
export const getApplications = () => { try { return JSON.parse(localStorage.getItem(APPLICATIONS_KEY) || '[]'); } catch { return []; } };
export const saveApplications = (items) => localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(items));
export const getUser = () => { try { const u = JSON.parse(localStorage.getItem(USER_KEY) || 'null'); return u && isValidRole(u.role) ? u : null; } catch { return null; } };
export const saveUser = (user) => localStorage.setItem(USER_KEY, JSON.stringify(user));
export const clearUser = () => localStorage.removeItem(USER_KEY);
