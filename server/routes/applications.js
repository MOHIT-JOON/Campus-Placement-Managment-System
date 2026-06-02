const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const Job = require('../models/Job');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all applications (Admin only)
router.get('/', auth, async (req, res) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Access Denied' });
    try {
        const applications = await Application.findAll({
            include: [
                { model: Job, attributes: ['title', 'company'] },
                { model: User, as: 'applicant', attributes: ['name', 'email'] }
            ]
        });
        res.json(applications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get my applications (Student only)
router.get('/my', auth, async (req, res) => {
    if (req.user.role !== 'student') return res.status(403).json({ message: 'Access Denied' });
    try {
        const applications = await Application.findAll({
            where: { applicantId: req.user._id },
            include: [{ model: Job, attributes: ['title', 'company', 'location', 'salary'] }]
        });
        res.json(applications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get applications for a specific job (Recruiter/Admin)
router.get('/job/:jobId', auth, async (req, res) => {
    try {
        const job = await Job.findByPk(req.params.jobId);
        if (!job) return res.status(404).json({ message: 'Job not found' });

        // Check ownership
        if (req.user.role !== 'admin' && job.postedBy !== req.user._id) {
            return res.status(403).json({ message: 'Access Denied' });
        }

        const applications = await Application.findAll({
            where: { jobId: req.params.jobId },
            include: [{ model: User, as: 'applicant', attributes: ['name', 'email'] }]
        });
        res.json(applications);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update application status (Recruiter/Admin)
router.put('/:id/status', auth, async (req, res) => {
    try {
        const application = await Application.findByPk(req.params.id, {
            include: [Job]
        });
        
        if (!application) return res.status(404).json({ message: 'Application not found' });

        // Check ownership
        if (req.user.role !== 'admin' && application.Job.postedBy !== req.user._id) {
            return res.status(403).json({ message: 'Access Denied' });
        }

        const { status } = req.body;
        if (!['applied', 'shortlisted', 'rejected', 'hired'].includes(status)) {
            return res.status(400).json({ message: 'Invalid status' });
        }

        application.status = status;
        await application.save();
        res.json(application);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
