import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const JobCard = ({ job, onApply, isApplied }) => {
    const { user } = useAuth();
    const [open, setOpen] = useState(false);

    const handleApply = async () => {
        try {
            await api.post(`/jobs/${job.id}/apply`, { resume: 'Link to resume' });
            onApply();
            alert('Applied successfully!');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to apply');
        }
    };

    const requirementsList = Array.isArray(job.requirements)
        ? job.requirements
        : (job.requirements ? [job.requirements] : []);

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 transition hover:shadow-md">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="w-full text-left p-5"
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h3 className="text-lg font-bold text-gray-900 truncate">{job.title}</h3>
                        <p className="text-sm text-gray-600 truncate">{job.company} • {job.location}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        {user.role === 'student' && (
                            <button
                                type="button"
                                onClick={(e) => { e.stopPropagation(); handleApply(); }}
                                disabled={isApplied}
                                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors
                                    ${isApplied
                                        ? 'bg-green-100 text-green-700 cursor-default'
                                        : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                            >
                                {isApplied ? '✓ Applied' : 'Apply'}
                            </button>
                        )}
                        <span className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-gray-200 bg-white text-gray-700">
                            {open ? '▲' : '▼'}
                        </span>
                    </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-gray-500">
                    <span className="inline-flex items-center rounded-full bg-gray-50 px-3 py-1 border border-gray-100">
                        Salary: {job.salary || 'Not disclosed'}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-gray-50 px-3 py-1 border border-gray-100">
                        Posted: {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : '—'}
                    </span>
                </div>
            </button>

            {open && (
                <div className="px-5 pb-5 -mt-2">
                    <div className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                        <h4 className="text-sm font-bold text-gray-900">Job Description</h4>
                        <p className="mt-2 text-sm text-gray-700 leading-relaxed">{job.description}</p>

                        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="rounded-lg bg-white border border-gray-100 p-4">
                                <h5 className="text-xs font-semibold text-gray-900 uppercase tracking-wide">Requirements</h5>
                                {requirementsList.length > 0 ? (
                                    <ul className="mt-2 list-disc list-inside text-sm text-gray-700 space-y-1">
                                        {requirementsList.map((req, i) => <li key={i}>{req}</li>)}
                                    </ul>
                                ) : (
                                    <p className="mt-2 text-sm text-gray-600">No specific requirements listed.</p>
                                )}
                            </div>
                            <div className="rounded-lg bg-white border border-gray-100 p-4">
                                <h5 className="text-xs font-semibold text-gray-900 uppercase tracking-wide">Recruiter</h5>
                                <p className="mt-2 text-sm text-gray-700">
                                    {job.recruiter?.name || '—'}
                                </p>
                                <p className="mt-1 text-sm text-gray-600">
                                    {job.recruiter?.email || ''}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobCard;
