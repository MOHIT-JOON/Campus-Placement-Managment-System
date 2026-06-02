import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const getRoleFromUrl = () => {
    const params = new URLSearchParams(window.location.search);
    const role = params.get('role');
    if (role === 'student' || role === 'recruiter' || role === 'admin') return role;
    return 'student';
};

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: getRoleFromUrl()
    });
    const [error, setError] = useState('');
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await register(formData);
        if (res.success) {
            navigate('/login');
        } else {
            setError(res.message);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10">
            <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur shadow-sm overflow-hidden">
                <div className="px-8 py-10">
                    <h2 className="text-2xl font-extrabold text-center text-gray-900">Create Account</h2>
                    <p className="mt-2 text-center text-sm text-gray-600">Join the portal and start managing placements.</p>

                    {error && <div className="mt-6 bg-red-50 text-red-700 border border-red-200 p-3 rounded-lg">{error}</div>}

                    <form onSubmit={handleSubmit} className="mt-6">
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Full Name</label>
                    <input 
                        type="text" 
                        name="name"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Email Address</label>
                    <input 
                        type="email" 
                        name="email"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Password</label>
                    <input 
                        type="password" 
                        name="password"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 mb-2">I am a</label>
                    <select 
                        name="role"
                        className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="student">Student</option>
                        <option value="recruiter">Recruiter</option>
                        <option value="admin">Admin (For Testing)</option>
                    </select>
                </div>
                <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-lg hover:from-blue-700 hover:to-indigo-700 font-semibold shadow-sm">
                    Register
                </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-600">
                        Already have an account? <Link className="font-semibold text-blue-700 hover:underline" to="/login">Login</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
