import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await login(email, password);
        if (res.success) {
            navigate('/dashboard');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur shadow-sm overflow-hidden">
                <div className="px-8 py-10">
                    <h2 className="text-2xl font-extrabold text-center text-gray-900">Login</h2>
                    <p className="mt-2 text-center text-sm text-gray-600">Welcome back. Continue to your dashboard.</p>

                    {error && <div className="mt-6 bg-red-50 text-red-700 border border-red-200 p-3 rounded-lg">{error}</div>}

                    <form onSubmit={handleSubmit} className="mt-6">
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email Address</label>
                    <input 
                        type="email" 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">Password</label>
                    <input 
                        type="password" 
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 font-semibold shadow-sm">
                    Login
                </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-600">
                        New here? <Link className="font-semibold text-blue-700 hover:underline" to="/register">Create an account</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
