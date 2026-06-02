import { useState, useEffect } from 'react';
import api from '../utils/api';
import CreateJobForm from './CreateJobForm';

const RecruiterDashboard = () => {
    const [jobs, setJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateForm, setShowCreateForm] = useState(false);

    const fetchJobs = async () => {
        try {
            const res = await api.get('/jobs/my');
            setJobs(res.data);
        } catch (error) {
            console.error('Error fetching jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchApplications = async (jobId) => {
        try {
            const res = await api.get(`/applications/job/${jobId}`);
            setApplications(res.data);
            setSelectedJob(jobId);
        } catch (error) {
            console.error('Error fetching applications:', error);
        }
    };

    const updateStatus = async (appId, newStatus) => {
        try {
            await api.put(`/applications/${appId}/status`, { status: newStatus });
            if (selectedJob) {
                fetchApplications(selectedJob);
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-10 text-center text-gray-600">
                Loading recruiter dashboard...
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">Recruiter Dashboard</h2>
                    <p className="text-gray-600">Post jobs and manage applicants in one place.</p>
                </div>
                <button 
                    onClick={() => setShowCreateForm(!showCreateForm)}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 shadow-sm"
                >
                    {showCreateForm ? 'Cancel' : 'Post New Job'}
                </button>
            </div>

            {showCreateForm && (
                <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
                    <CreateJobForm onJobCreated={() => {
                        setShowCreateForm(false);
                        fetchJobs();
                    }} />
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    {jobs.map(job => (
                        <div 
                            key={job.id} 
                            onClick={() => fetchApplications(job.id)}
                            className={`p-4 border rounded-xl cursor-pointer hover:shadow-md transition-shadow ${selectedJob === job.id ? 'border-blue-500 bg-blue-50' : 'bg-white border-gray-100'}`}
                        >
                            <h3 className="font-bold text-lg">{job.title}</h3>
                            <p className="text-gray-600">{job.company}</p>
                            <div className="mt-2 text-sm text-gray-500">
                                <span className="block">Location: {job.location}</span>
                                <span className="block">Posted: {new Date(job.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                    {jobs.length === 0 && (
                        <div className="bg-white rounded-xl border border-gray-100 p-6 text-gray-600">
                            No jobs posted yet. Click “Post New Job” to create your first listing.
                        </div>
                    )}
                </div>

                <div className="lg:col-span-2">
                    {selectedJob ? (
                        <div className="bg-white rounded-lg shadow overflow-hidden">
                            <div className="px-6 py-4 border-b flex justify-between items-center">
                                <h3 className="text-lg font-semibold">Applicants</h3>
                                <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                                    Total: {applications.length}
                                </span>
                            </div>
                            <div className="divide-y divide-gray-200">
                                {applications.map(app => (
                                    <div key={app.id} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                        <div>
                                            <h4 className="font-medium text-lg">{app.applicant?.name}</h4>
                                            <p className="text-sm text-gray-500">{app.applicant?.email}</p>
                                            <p className="text-xs text-gray-400 mt-1">Applied: {new Date(app.appliedAt).toLocaleDateString()}</p>
                                            <span className={`mt-2 inline-flex text-xs leading-5 font-semibold rounded-full px-2 py-1
                                                ${app.status === 'hired' ? 'bg-green-100 text-green-800' : 
                                                  app.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                                                  app.status === 'shortlisted' ? 'bg-blue-100 text-blue-800' : 
                                                  'bg-yellow-100 text-yellow-800'}`}>
                                                {app.status.toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex space-x-2">
                                            {app.status !== 'shortlisted' && app.status !== 'hired' && (
                                                <button 
                                                    onClick={() => updateStatus(app.id, 'shortlisted')}
                                                    className="px-3 py-1 bg-blue-50 text-blue-600 border border-blue-200 rounded text-sm hover:bg-blue-100"
                                                >
                                                    Shortlist
                                                </button>
                                            )}
                                            {app.status !== 'hired' && (
                                                <button 
                                                    onClick={() => updateStatus(app.id, 'hired')}
                                                    className="px-3 py-1 bg-green-50 text-green-600 border border-green-200 rounded text-sm hover:bg-green-100"
                                                >
                                                    Hire
                                                </button>
                                            )}
                                            {app.status !== 'rejected' && app.status !== 'hired' && (
                                                <button 
                                                    onClick={() => updateStatus(app.id, 'rejected')}
                                                    className="px-3 py-1 bg-red-50 text-red-600 border border-red-200 rounded text-sm hover:bg-red-100"
                                                >
                                                    Reject
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                {applications.length === 0 && (
                                    <div className="p-10 text-center text-gray-500">
                                        <p>No applicants for this job yet.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center bg-white rounded-xl border border-gray-100 p-10 text-gray-500 shadow-sm">
                            <p className="text-lg font-semibold text-gray-800">Select a job</p>
                            <p className="mt-1">Choose a posting on the left to view applicants and update status.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RecruiterDashboard;
