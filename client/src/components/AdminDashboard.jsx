import { useState, useEffect } from 'react';
import api from '../utils/api';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalJobs: 0,
        activeRecruiters: 0,
        totalApplications: 0,
        recentApplications: []
    });
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            // In a real app, these would be separate optimized endpoints
            const [jobsRes, appsRes] = await Promise.all([
                api.get('/jobs'),
                api.get('/applications')
            ]);
            
            const jobs = jobsRes.data;
            const apps = appsRes.data;
            
            setStats({
                totalJobs: jobs.length,
                activeRecruiters: new Set(jobs.map(j => j.postedBy)).size,
                totalApplications: apps.length,
                recentApplications: apps.slice(0, 5) // Last 5 applications
            });
        } catch (error) {
            console.error('Error fetching admin stats:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    if (loading) return <div>Loading stats...</div>;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-100 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-bold text-blue-800">Total Jobs</h3>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{stats.totalJobs}</p>
                </div>
                <div className="bg-green-100 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-bold text-green-800">Active Recruiters</h3>
                    <p className="text-4xl font-bold text-green-600 mt-2">{stats.activeRecruiters}</p>
                </div>
                <div className="bg-purple-100 p-6 rounded-lg shadow-sm">
                    <h3 className="text-lg font-bold text-purple-800">Total Applications</h3>
                    <p className="text-4xl font-bold text-purple-600 mt-2">{stats.totalApplications}</p>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicant</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Job</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {stats.recentApplications.map(app => (
                                <tr key={app.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">{app.applicant?.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{app.Job?.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${app.status === 'hired' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(app.appliedAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
