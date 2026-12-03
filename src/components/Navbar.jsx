import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, UserRound } from 'lucide-react';
import Brand from './Brand';
import { useApp } from '../context/JobsContext';
import { ROLE_USER, ROLE_HR } from '../utils/auth';
export default function Navbar() { const [open, setOpen] = useState(false); const { user, logout } = useApp(); const navigate = useNavigate();
 const close = () => setOpen(false);
 return <header className="site-header"><div className="container nav-wrap"><Brand/><button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button><nav className={open ? 'main-nav open' : 'main-nav'}><NavLink onClick={close} to="/" end>Home</NavLink><NavLink onClick={close} to="/jobs">Find Jobs</NavLink>{user?.role === ROLE_USER && <NavLink onClick={close} to="/my-applications">My Applications</NavLink>}{user?.role === ROLE_HR && <NavLink onClick={close} to="/admin">HR Dashboard</NavLink>}<div className="nav-actions">{user ? <><span className="nav-user"><UserRound size={15}/>{user.name}</span><button className="btn btn-ghost btn-small" onClick={() => { logout(); close(); navigate('/', { replace: true }); }}>Logout</button></> : <><Link className="btn btn-ghost btn-small" onClick={close} to="/login">Log in</Link><Link className="btn btn-primary btn-small" onClick={close} to="/register">Get started</Link></>}</div></nav></div></header>;
}
