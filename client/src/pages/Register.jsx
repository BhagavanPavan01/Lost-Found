import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(name, email, password);
            navigate('/');
        } catch (error) {
            alert('Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[calc(100vh-64px)] px-4 animate-fade-in py-10">
            <div className="card w-full max-w-sm bg-base-100 shadow border border-base-200">
                <div className="card-body p-6 sm:p-8">
                    <h2 className="card-title text-2xl font-bold justify-center mb-1">Create Account</h2>
                    <p className="text-center text-sm text-base-content/70 mb-5">
                        Join us to find or report items.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div className="form-control">
                            <label className="label py-1">
                                <span className="label-text text-xs font-bold">Full Name</span>
                            </label>
                            <input type="text" placeholder="John Doe" className="input input-sm input-bordered w-full"
                                value={name} onChange={e => setName(e.target.value)} required />
                        </div>

                        <div className="form-control">
                            <label className="label py-1">
                                <span className="label-text text-xs font-bold">Email address</span>
                            </label>
                            <input type="email" placeholder="you@example.com" className="input input-sm input-bordered w-full"
                                value={email} onChange={e => setEmail(e.target.value)} required />
                        </div>

                        <div className="form-control">
                            <label className="label py-1">
                                <span className="label-text text-xs font-bold">Password</span>
                            </label>
                            <input type="password" placeholder="••••••••" className="input input-sm input-bordered w-full"
                                value={password} onChange={e => setPassword(e.target.value)} required />
                        </div>

                        <div className="form-control mt-4">
                            <button type="submit" className="btn btn-primary btn-sm w-full font-medium" disabled={loading}>
                                {loading ? <span className="loading loading-spinner loading-sm"></span> : 'Sign Up'}
                            </button>
                        </div>
                    </form>

                    <div className="divider text-xs my-4">OR</div>

                    <div className="text-center text-xs">
                        <span className="text-base-content/70">Already have an account? </span>
                        <Link to="/login" className="link link-primary font-bold">Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
