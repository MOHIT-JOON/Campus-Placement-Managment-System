import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="py-6">
            <div className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur shadow-sm overflow-hidden">
                <div className="px-6 py-10 sm:px-10">
                    <div className="mx-auto max-w-3xl text-center">
                        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
                            Campus Placement Portal
                        </h1>
                        <p className="mt-4 text-lg text-gray-600">
                            Streamline recruitment, automate eligibility checks, and provide real-time updates for students, recruiters, and placement officers.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                            <Link
                                to="/register"
                                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 font-semibold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700"
                            >
                                Get Started
                            </Link>
                            <Link
                                to="/login"
                                className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-800 shadow-sm hover:bg-gray-50"
                            >
                                Login
                            </Link>
                        </div>
                    </div>

                    <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Link to="/register?role=student" className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                            <h3 className="text-lg font-bold text-gray-900">For Students</h3>
                            <p className="mt-2 text-gray-600">Browse jobs, apply instantly, and track application status in one dashboard.</p>
                            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
                        </Link>
                        <Link to="/register?role=recruiter" className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                            <h3 className="text-lg font-bold text-gray-900">For Recruiters</h3>
                            <p className="mt-2 text-gray-600">Post jobs, view applicants, and update statuses like shortlisted, hired, or rejected.</p>
                            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
                        </Link>
                        <Link to="/register?role=admin" className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                            <h3 className="text-lg font-bold text-gray-900">For Admins</h3>
                            <p className="mt-2 text-gray-600">Monitor system activity, key metrics, and overall placement performance.</p>
                            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
