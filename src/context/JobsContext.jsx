import React, { createContext, useContext, useEffect, useState } from 'react';
import { fetchJobs, demoJobs } from '../services/jobsApi';
import { getApplications, saveApplications, getUser, saveUser, clearUser, USER_KEY } from '../utils/storage';
const JobsContext = createContext(null);
export function JobsProvider({ children }) {
  const [jobs, setJobs] = useState([]); const [links, setLinks] = useState({}); const [meta, setMeta] = useState({});
  const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [isDemoFallback, setIsDemoFallback] = useState(false);
  const [applications, setApplications] = useState(getApplications); const [user, setUser] = useState(getUser);
  const loadJobs = async (page = 1) => { setLoading(true); setError(''); try { const result = await fetchJobs(page); setJobs(result.jobs); setLinks(result.links); setMeta(result.meta); setIsDemoFallback(false); } catch (err) { setError(err.message || 'Unable to load jobs.'); if (page === 1) { setJobs(demoJobs); setLinks({ next: null, prev: null }); setMeta({ current_page: 1 }); setIsDemoFallback(true); } } finally { setLoading(false); } };
  useEffect(() => { loadJobs(1); }, []);
  useEffect(() => { saveApplications(applications); }, [applications]);
  // Keep session in sync if it changes in another tab (e.g. logout elsewhere).
  useEffect(() => { const onStorage = (e) => { if (e.key === USER_KEY || e.key === null) setUser(getUser()); }; window.addEventListener('storage', onStorage); return () => window.removeEventListener('storage', onStorage); }, []);
  const addApplication = (application) => setApplications(current => [{ ...application, id: `${Date.now()}`, status: 'Pending', appliedAt: new Date().toISOString() }, ...current]);
  const updateStatus = (id, status) => setApplications(current => current.map(item => item.id === id ? { ...item, status } : item));
  const login = (profile) => { setUser(profile); saveUser(profile); };
  const logout = () => { setUser(null); clearUser(); };
  return <JobsContext.Provider value={{ jobs, links, meta, loading, error, isDemoFallback, loadJobs, applications, addApplication, updateStatus, user, login, logout }}>{children}</JobsContext.Provider>;
}
export const useApp = () => useContext(JobsContext);
