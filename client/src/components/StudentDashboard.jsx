import { useState, useEffect } from 'react';
import api from '../utils/api';
import JobCard from './JobCard';
import { useAuth } from '../context/AuthContext';

const StudentDashboard = () => {
    const { user, logout, updateUser } = useAuth();
    const [jobs, setJobs] = useState([]);
    const [applications, setApplications] = useState([]);
    const [activeTab, setActiveTab] = useState('jobs');
    const [loading, setLoading] = useState(true);
    const [profileLoading, setProfileLoading] = useState(false);
    const [profileError, setProfileError] = useState('');
    const [profileSaved, setProfileSaved] = useState('');
    const [profileForm, setProfileForm] = useState({
        name: '',
        email: '',
        profilePhotoUrl: '',
        gender: '',
        dob: '',
        contactNumber: '',
        addressCity: '',
        addressState: '',
        collegeName: '',
        course: '',
        specialization: '',
        currentYearOrSemester: '',
        percentage10: '',
        percentage12: '',
        percentageGraduation: '',
        backlogs: '',
        yearOfPassing: '',
        technicalSkillsText: '',
        toolsAndTechnologiesText: '',
        softSkillsText: '',
        projects: [],
        internships: [],
        certifications: [],
        hackathonsText: '',
        codingCompetitionsText: '',
        awardsText: '',
        activitiesClubsText: '',
        linkedinProfile: '',
        githubProfile: '',
        portfolioWebsite: ''
    });

    const splitLines = (value) =>
        String(value || '')
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean);

    const joinLines = (arrOrText) => {
        if (Array.isArray(arrOrText)) return arrOrText.filter(Boolean).join('\n');
        return String(arrOrText || '');
    };

    const emptyProject = () => ({
        title: '',
        description: '',
        technologiesUsed: '',
        role: '',
        githubLink: '',
        liveLink: ''
    });

    const emptyInternship = () => ({
        companyName: '',
        role: '',
        duration: '',
        workDescription: ''
    });

    const emptyCertification = () => ({
        courseName: '',
        platform: '',
        completionDate: ''
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const [jobsRes, appsRes] = await Promise.all([
                api.get('/jobs'),
                api.get('/applications/my')
            ]);
            setJobs(jobsRes.data);
            setApplications(appsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleApply = async () => {
        await fetchData(); // Refresh data after applying
    };

    const loadProfile = async () => {
        setProfileSaved('');
        setProfileError('');
        setProfileLoading(true);
        try {
            const res = await api.get('/auth/me');
            const me = res.data;
            setProfileForm({
                name: me.name || '',
                email: me.email || '',
                profilePhotoUrl: me.profile?.profilePhotoUrl || '',
                gender: me.profile?.gender || '',
                dob: me.profile?.dob || '',
                contactNumber: me.profile?.contactNumber || '',
                addressCity: me.profile?.addressCity || '',
                addressState: me.profile?.addressState || '',
                collegeName: me.profile?.collegeName || '',
                course: me.profile?.course || '',
                specialization: me.profile?.specialization || '',
                currentYearOrSemester: me.profile?.currentYearOrSemester || '',
                percentage10: me.profile?.percentage10 || '',
                percentage12: me.profile?.percentage12 || '',
                percentageGraduation: me.profile?.percentageGraduation || '',
                backlogs: me.profile?.backlogs || '',
                yearOfPassing: me.profile?.yearOfPassing || '',
                technicalSkillsText: joinLines(me.profile?.technicalSkills),
                toolsAndTechnologiesText: joinLines(me.profile?.toolsAndTechnologies),
                softSkillsText: joinLines(me.profile?.softSkills),
                projects: Array.isArray(me.profile?.projects) ? me.profile.projects : [],
                internships: Array.isArray(me.profile?.internships) ? me.profile.internships : [],
                certifications: Array.isArray(me.profile?.certifications) ? me.profile.certifications : [],
                hackathonsText: joinLines(me.profile?.achievements?.hackathons),
                codingCompetitionsText: joinLines(me.profile?.achievements?.codingCompetitions),
                awardsText: joinLines(me.profile?.achievements?.awards),
                activitiesClubsText: joinLines(me.profile?.achievements?.activitiesClubs),
                linkedinProfile: me.profile?.onlineProfiles?.linkedinProfile || '',
                githubProfile: me.profile?.onlineProfiles?.githubProfile || '',
                portfolioWebsite: me.profile?.onlineProfiles?.portfolioWebsite || ''
            });
        } catch (error) {
            setProfileError(error.response?.data?.message || 'Failed to load profile');
        } finally {
            setProfileLoading(false);
        }
    };

    const saveProfile = async () => {
        setProfileSaved('');
        setProfileError('');
        setProfileLoading(true);
        try {
            const payload = {
                name: profileForm.name,
                email: profileForm.email,
                profile: {
                    profilePhotoUrl: profileForm.profilePhotoUrl,
                    gender: profileForm.gender,
                    dob: profileForm.dob,
                    contactNumber: profileForm.contactNumber,
                    addressCity: profileForm.addressCity,
                    addressState: profileForm.addressState,
                    collegeName: profileForm.collegeName,
                    course: profileForm.course,
                    specialization: profileForm.specialization,
                    currentYearOrSemester: profileForm.currentYearOrSemester,
                    percentage10: profileForm.percentage10,
                    percentage12: profileForm.percentage12,
                    percentageGraduation: profileForm.percentageGraduation,
                    backlogs: profileForm.backlogs,
                    yearOfPassing: profileForm.yearOfPassing,
                    technicalSkills: splitLines(profileForm.technicalSkillsText),
                    toolsAndTechnologies: splitLines(profileForm.toolsAndTechnologiesText),
                    softSkills: splitLines(profileForm.softSkillsText),
                    projects: Array.isArray(profileForm.projects) ? profileForm.projects : [],
                    internships: Array.isArray(profileForm.internships) ? profileForm.internships : [],
                    certifications: Array.isArray(profileForm.certifications) ? profileForm.certifications : [],
                    achievements: {
                        hackathons: splitLines(profileForm.hackathonsText),
                        codingCompetitions: splitLines(profileForm.codingCompetitionsText),
                        awards: splitLines(profileForm.awardsText),
                        activitiesClubs: splitLines(profileForm.activitiesClubsText)
                    },
                    onlineProfiles: {
                        linkedinProfile: profileForm.linkedinProfile,
                        githubProfile: profileForm.githubProfile,
                        portfolioWebsite: profileForm.portfolioWebsite
                    }
                }
            };

            const res = await api.put('/auth/me', payload);
            updateUser({ ...user, ...res.data });
            setProfileSaved('Profile updated successfully.');
        } catch (error) {
            setProfileError(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setProfileLoading(false);
        }
    };

    const addProject = () => setProfileForm((p) => ({ ...p, projects: [...(p.projects || []), emptyProject()] }));
    const removeProject = (index) => setProfileForm((p) => ({ ...p, projects: (p.projects || []).filter((_, i) => i !== index) }));
    const updateProject = (index, patch) =>
        setProfileForm((p) => ({
            ...p,
            projects: (p.projects || []).map((proj, i) => (i === index ? { ...proj, ...patch } : proj))
        }));

    const addInternship = () => setProfileForm((p) => ({ ...p, internships: [...(p.internships || []), emptyInternship()] }));
    const removeInternship = (index) => setProfileForm((p) => ({ ...p, internships: (p.internships || []).filter((_, i) => i !== index) }));
    const updateInternship = (index, patch) =>
        setProfileForm((p) => ({
            ...p,
            internships: (p.internships || []).map((it, i) => (i === index ? { ...it, ...patch } : it))
        }));

    const addCertification = () => setProfileForm((p) => ({ ...p, certifications: [...(p.certifications || []), emptyCertification()] }));
    const removeCertification = (index) => setProfileForm((p) => ({ ...p, certifications: (p.certifications || []).filter((_, i) => i !== index) }));
    const updateCertification = (index, patch) =>
        setProfileForm((p) => ({
            ...p,
            certifications: (p.certifications || []).map((c, i) => (i === index ? { ...c, ...patch } : c))
        }));

    if (loading) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between gap-4 border-b">
                <div className="flex space-x-4">
                <button
                    className={`py-2 px-4 ${activeTab === 'jobs' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('jobs')}
                >
                    Available Jobs
                </button>
                <button
                    className={`py-2 px-4 ${activeTab === 'applications' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
                    onClick={() => setActiveTab('applications')}
                >
                    My Applications
                </button>
                <button
                    className={`py-2 px-4 ${activeTab === 'profile' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}
                    onClick={() => { setActiveTab('profile'); loadProfile(); }}
                >
                    Profile
                </button>
                </div>

                <button
                    onClick={logout}
                    className="hidden sm:inline-flex items-center rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800"
                >
                    Logout
                </button>
            </div>

            {activeTab === 'jobs' ? (
                <div className="grid gap-6">
                    {jobs.map(job => (
                        <JobCard key={job.id} job={job} onApply={handleApply} isApplied={applications.some(app => app.jobId === job.id)} />
                    ))}
                    {jobs.length === 0 && <p className="text-gray-500">No jobs available.</p>}
                </div>
            ) : activeTab === 'applications' ? (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job Title</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Company</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Applied At</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {applications.map(app => (
                                <tr key={app.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">{app.Job?.title}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">{app.Job?.company}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                            ${app.status === 'hired' ? 'bg-green-100 text-green-800' : 
                                              app.status === 'rejected' ? 'bg-red-100 text-red-800' : 
                                              app.status === 'shortlisted' ? 'bg-blue-100 text-blue-800' : 
                                              'bg-yellow-100 text-yellow-800'}`}>
                                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {new Date(app.appliedAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                            {applications.length === 0 && (
                                <tr>
                                    <td colSpan="4" className="px-6 py-4 text-center text-gray-500">No applications yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">My Profile</h3>
                            <p className="text-sm text-gray-600">View and edit your details.</p>
                        </div>
                        <button
                            onClick={logout}
                            className="sm:hidden inline-flex items-center rounded-lg bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-800"
                        >
                            Logout
                        </button>
                    </div>

                    {profileError && (
                        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                            {profileError}
                        </div>
                    )}
                    {profileSaved && (
                        <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                            {profileSaved}
                        </div>
                    )}

                    <div className="mt-6 space-y-8">
                        <div className="rounded-xl border border-gray-100 bg-gray-50 p-5">
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">1. Basic Personal Details</h4>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.name}
                                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Profile Photo (URL)</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="https://..."
                                        value={profileForm.profilePhotoUrl}
                                        onChange={(e) => setProfileForm({ ...profileForm, profilePhotoUrl: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Gender</label>
                                    <select
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.gender}
                                        onChange={(e) => setProfileForm({ ...profileForm, gender: e.target.value })}
                                    >
                                        <option value="">Select</option>
                                        <option value="male">Male</option>
                                        <option value="female">Female</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                                    <input
                                        type="date"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.dob}
                                        onChange={(e) => setProfileForm({ ...profileForm, dob: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Contact Number</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.contactNumber}
                                        onChange={(e) => setProfileForm({ ...profileForm, contactNumber: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email ID</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.email}
                                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">City</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.addressCity}
                                        onChange={(e) => setProfileForm({ ...profileForm, addressCity: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">State</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.addressState}
                                        onChange={(e) => setProfileForm({ ...profileForm, addressState: e.target.value })}
                                    />
                                </div>
                            </div>
                            {profileForm.profilePhotoUrl && (
                                <div className="mt-4 flex items-center gap-3">
                                    <img
                                        src={profileForm.profilePhotoUrl}
                                        alt="Profile"
                                        className="h-14 w-14 rounded-full object-cover border border-gray-200"
                                    />
                                    <span className="text-sm text-gray-600">Profile photo preview</span>
                                </div>
                            )}
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">2. Academic Information</h4>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">College/University Name</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.collegeName}
                                        onChange={(e) => setProfileForm({ ...profileForm, collegeName: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Course</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="B.Tech / MBA / BCA ..."
                                        value={profileForm.course}
                                        onChange={(e) => setProfileForm({ ...profileForm, course: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Branch / Specialization</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.specialization}
                                        onChange={(e) => setProfileForm({ ...profileForm, specialization: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Current Year / Semester</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.currentYearOrSemester}
                                        onChange={(e) => setProfileForm({ ...profileForm, currentYearOrSemester: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">10th Percentage</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.percentage10}
                                        onChange={(e) => setProfileForm({ ...profileForm, percentage10: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">12th Percentage</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.percentage12}
                                        onChange={(e) => setProfileForm({ ...profileForm, percentage12: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Graduation CGPA / Percentage</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.percentageGraduation}
                                        onChange={(e) => setProfileForm({ ...profileForm, percentageGraduation: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Backlogs (if any)</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.backlogs}
                                        onChange={(e) => setProfileForm({ ...profileForm, backlogs: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Year of Passing</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={profileForm.yearOfPassing}
                                        onChange={(e) => setProfileForm({ ...profileForm, yearOfPassing: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">3. Skills</h4>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700">Technical Skills</label>
                                    <textarea
                                        rows="6"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder={"One per line\nHTML\nCSS\nJavaScript"}
                                        value={profileForm.technicalSkillsText}
                                        onChange={(e) => setProfileForm({ ...profileForm, technicalSkillsText: e.target.value })}
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700">Tools & Technologies</label>
                                    <textarea
                                        rows="6"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder={"One per line\nGit\nVS Code\nReact"}
                                        value={profileForm.toolsAndTechnologiesText}
                                        onChange={(e) => setProfileForm({ ...profileForm, toolsAndTechnologiesText: e.target.value })}
                                    />
                                </div>
                                <div className="md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700">Soft Skills</label>
                                    <textarea
                                        rows="6"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder={"One per line\nCommunication\nLeadership\nTeamwork"}
                                        value={profileForm.softSkillsText}
                                        onChange={(e) => setProfileForm({ ...profileForm, softSkillsText: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">4. Projects</h4>
                                <button
                                    type="button"
                                    onClick={addProject}
                                    className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    Add Project
                                </button>
                            </div>
                            <div className="mt-4 space-y-4">
                                {(profileForm.projects || []).length === 0 && (
                                    <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                                        Add your projects (title, description, tech used, role, GitHub/Live links).
                                    </div>
                                )}
                                {(profileForm.projects || []).map((proj, idx) => (
                                    <div key={idx} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="font-semibold text-gray-900">Project {idx + 1}</p>
                                            <button
                                                type="button"
                                                onClick={() => removeProject(idx)}
                                                className="text-sm font-semibold text-red-600 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Project Title</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={proj.title || ''}
                                                    onChange={(e) => updateProject(idx, { title: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Role</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    placeholder="Frontend / Backend / Full Stack"
                                                    value={proj.role || ''}
                                                    onChange={(e) => updateProject(idx, { role: e.target.value })}
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                                <textarea
                                                    rows="3"
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={proj.description || ''}
                                                    onChange={(e) => updateProject(idx, { description: e.target.value })}
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700">Technologies Used</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    placeholder="HTML, CSS, JS, React..."
                                                    value={proj.technologiesUsed || ''}
                                                    onChange={(e) => updateProject(idx, { technologiesUsed: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">GitHub Link</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={proj.githubLink || ''}
                                                    onChange={(e) => updateProject(idx, { githubLink: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Live Link</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={proj.liveLink || ''}
                                                    onChange={(e) => updateProject(idx, { liveLink: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">5. Internships / Work Experience</h4>
                                <button
                                    type="button"
                                    onClick={addInternship}
                                    className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    Add Internship
                                </button>
                            </div>
                            <div className="mt-4 space-y-4">
                                {(profileForm.internships || []).length === 0 && (
                                    <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                                        Add your internships/work experience details.
                                    </div>
                                )}
                                {(profileForm.internships || []).map((it, idx) => (
                                    <div key={idx} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="font-semibold text-gray-900">Experience {idx + 1}</p>
                                            <button
                                                type="button"
                                                onClick={() => removeInternship(idx)}
                                                className="text-sm font-semibold text-red-600 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={it.companyName || ''}
                                                    onChange={(e) => updateInternship(idx, { companyName: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Role</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={it.role || ''}
                                                    onChange={(e) => updateInternship(idx, { role: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700">Duration</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    placeholder="e.g. 2 months"
                                                    value={it.duration || ''}
                                                    onChange={(e) => updateInternship(idx, { duration: e.target.value })}
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-gray-700">Work Description</label>
                                                <textarea
                                                    rows="3"
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={it.workDescription || ''}
                                                    onChange={(e) => updateInternship(idx, { workDescription: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <div className="flex items-center justify-between gap-3">
                                <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">6. Certifications</h4>
                                <button
                                    type="button"
                                    onClick={addCertification}
                                    className="inline-flex items-center rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"
                                >
                                    Add Certification
                                </button>
                            </div>
                            <div className="mt-4 space-y-4">
                                {(profileForm.certifications || []).length === 0 && (
                                    <div className="rounded-lg border border-dashed border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                                        Add any certifications you completed.
                                    </div>
                                )}
                                {(profileForm.certifications || []).map((c, idx) => (
                                    <div key={idx} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                                        <div className="flex items-center justify-between gap-3">
                                            <p className="font-semibold text-gray-900">Certification {idx + 1}</p>
                                            <button
                                                type="button"
                                                onClick={() => removeCertification(idx)}
                                                className="text-sm font-semibold text-red-600 hover:underline"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                        <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                                            <div className="md:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Course Name</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={c.courseName || ''}
                                                    onChange={(e) => updateCertification(idx, { courseName: e.target.value })}
                                                />
                                            </div>
                                            <div className="md:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Platform</label>
                                                <input
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    placeholder="Coursera / Udemy ..."
                                                    value={c.platform || ''}
                                                    onChange={(e) => updateCertification(idx, { platform: e.target.value })}
                                                />
                                            </div>
                                            <div className="md:col-span-1">
                                                <label className="block text-sm font-medium text-gray-700">Completion Date</label>
                                                <input
                                                    type="date"
                                                    className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                                    value={c.completionDate || ''}
                                                    onChange={(e) => updateCertification(idx, { completionDate: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">7. Achievements & Activities</h4>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Hackathons</label>
                                    <textarea
                                        rows="5"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="One per line"
                                        value={profileForm.hackathonsText}
                                        onChange={(e) => setProfileForm({ ...profileForm, hackathonsText: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Coding Competitions</label>
                                    <textarea
                                        rows="5"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="One per line"
                                        value={profileForm.codingCompetitionsText}
                                        onChange={(e) => setProfileForm({ ...profileForm, codingCompetitionsText: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Awards</label>
                                    <textarea
                                        rows="5"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="One per line"
                                        value={profileForm.awardsText}
                                        onChange={(e) => setProfileForm({ ...profileForm, awardsText: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">College Activities / Clubs</label>
                                    <textarea
                                        rows="5"
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="One per line"
                                        value={profileForm.activitiesClubsText}
                                        onChange={(e) => setProfileForm({ ...profileForm, activitiesClubsText: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-gray-100 bg-white p-5">
                            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">8. Online Profiles</h4>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">LinkedIn</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="https://linkedin.com/in/..."
                                        value={profileForm.linkedinProfile}
                                        onChange={(e) => setProfileForm({ ...profileForm, linkedinProfile: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">GitHub</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="https://github.com/..."
                                        value={profileForm.githubProfile}
                                        onChange={(e) => setProfileForm({ ...profileForm, githubProfile: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Portfolio Website</label>
                                    <input
                                        className="mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="https://..."
                                        value={profileForm.portfolioWebsite}
                                        onChange={(e) => setProfileForm({ ...profileForm, portfolioWebsite: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-3">
                        <button
                            type="button"
                            disabled={profileLoading}
                            onClick={saveProfile}
                            className="inline-flex items-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60"
                        >
                            {profileLoading ? 'Saving...' : 'Save Changes'}
                        </button>
                        <button
                            type="button"
                            disabled={profileLoading}
                            onClick={loadProfile}
                            className="inline-flex items-center rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 disabled:opacity-60"
                        >
                            Refresh
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StudentDashboard;
