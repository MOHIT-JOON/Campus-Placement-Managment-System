import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useAuth();

    return (
        <nav className="sticky top-0 z-40 border-b border-white/30 bg-white/70 backdrop-blur shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-700">
                        Placement Portal
                    </Link>
                    <div className="flex items-center gap-2 sm:gap-3">
                        <Link to="/" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                            Home
                        </Link>
                        {user ? (
                            <>
                                <Link to="/dashboard" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                                    Dashboard
                                </Link>
                                <Link
                                    to="/dashboard"
                                    className="hidden sm:inline-flex items-center rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700 capitalize hover:bg-gray-50"
                                >
                                    {user.role}
                                </Link>
                                <button
                                    onClick={logout}
                                    className="ml-1 inline-flex items-center rounded-lg bg-gradient-to-r from-gray-900 to-gray-700 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:from-gray-800 hover:to-gray-600"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100">
                                    Login
                                </Link>
                                <Link to="/register" className="inline-flex items-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
