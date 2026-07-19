import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => location.pathname === path ? 'active' : '';

    return (
        <div className="navbar bg-base-100 min-h-[3.5rem] sticky top-0 z-50 shadow-sm border-b border-base-200 px-2 lg:px-6">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost btn-sm lg:hidden px-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow-md bg-base-100 rounded-box w-48 border border-base-200">
                        {user ? (
                            <>
                                <li><Link to="/" className={isActive('/')}>Dashboard</Link></li>
                                <li><Link to="/create-report" className={isActive('/create-report')}>Report Item</Link></li>
                            </>
                        ) : (
                            <>
                                <li><Link to="/login">Login</Link></li>
                                <li><Link to="/register">Register</Link></li>
                            </>
                        )}
                    </ul>
                </div>
                <Link to="/" className="btn btn-ghost btn-sm text-lg gap-2 normal-case font-bold px-2">
                    <div className="w-6 h-6 bg-primary text-primary-content rounded-md flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                    Lost & Found
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-1 font-semibold text-sm">
                    {user && (
                        <>
                            <li><Link to="/" className={`px-4 rounded-md ${isActive('/')}`}>Dashboard</Link></li>
                            <li><Link to="/create-report" className={`px-4 rounded-md ${isActive('/create-report')}`}>Report Item</Link></li>
                        </>
                    )}
                </ul>
            </div>

            <div className="navbar-end gap-2">
                {user ? (
                    <div className="dropdown dropdown-end">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-sm flex items-center gap-1.5 px-2">
                            <div className="avatar placeholder">
                                <div className="bg-neutral text-neutral-content rounded-full w-6">
                                    <span className="text-[10px] uppercase font-bold">{user.name.charAt(0)}</span>
                                </div>
                            </div>
                            <span className="hidden sm:inline font-bold text-xs">{user.name}</span>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                        </div>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content z-[1] p-2 shadow-md bg-base-100 rounded-box w-40 mt-3 border border-base-200">
                            <li><button onClick={handleLogout} className="text-error font-medium hover:bg-error/10">Logout</button></li>
                        </ul>
                    </div>
                ) : (
                    <div className="hidden sm:flex gap-2">
                        <Link to="/login" className="btn btn-ghost btn-sm font-semibold">Login</Link>
                        <Link to="/register" className="btn btn-primary btn-sm font-semibold shadow-sm">Sign Up</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Navbar;
