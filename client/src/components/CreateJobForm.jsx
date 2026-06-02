import { useState } from 'react';
import api from '../utils/api';

const CreateJobForm = ({ onJobCreated }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        company: '',
        location: '',
        salary: '',
        requirementsText: ''
    });
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            setSubmitting(true);
            const requirements = formData.requirementsText
                .split('\n')
                .map((s) => s.trim())
                .filter(Boolean);

            await api.post('/jobs', {
                title: formData.title,
                description: formData.description,
                company: formData.company,
                location: formData.location,
                salary: formData.salary,
                requirements
            });
            onJobCreated();
            setFormData({ title: '', description: '', company: '', location: '', salary: '', requirementsText: '' });
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to create job');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h3 className="text-xl font-bold text-gray-900">Post a New Job</h3>
                    <p className="text-sm text-gray-600">Fill the details to publish this job for students.</p>
                </div>
            </div>

            {error && (
                <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700">Job Title</label>
                    <input
                        placeholder="e.g. Software Engineer Intern"
                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.title}
                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                        required
                    />
                </div>

                <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700">Company</label>
                    <input
                        placeholder="e.g. ABC Technologies"
                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.company}
                        onChange={e => setFormData({ ...formData, company: e.target.value })}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Location</label>
                    <input
                        placeholder="e.g. Pune / Remote"
                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.location}
                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Salary</label>
                    <input
                        placeholder="e.g. 10 LPA"
                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                        value={formData.salary}
                        onChange={e => setFormData({ ...formData, salary: e.target.value })}
                    />
                </div>
            </div>

            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                    placeholder="Describe role, eligibility, responsibilities, and selection process..."
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                    rows="5"
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                    required
                />
            </div>

            <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700">Requirements</label>
                <textarea
                    placeholder={"Enter one requirement per line.\nExample:\n- CGPA 7+\n- JavaScript/React\n- Good communication"}
                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                    rows="4"
                    value={formData.requirementsText}
                    onChange={e => setFormData({ ...formData, requirementsText: e.target.value })}
                />
            </div>

            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
                <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-2.5 font-semibold text-white shadow-sm hover:from-green-700 hover:to-emerald-700 disabled:opacity-60"
                >
                    {submitting ? 'Posting...' : 'Post Job'}
                </button>
                <span className="text-sm text-gray-500">Students will see this job immediately after posting.</span>
            </div>
        </form>
    );
};

export default CreateJobForm;
