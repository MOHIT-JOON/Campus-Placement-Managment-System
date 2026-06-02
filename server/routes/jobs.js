const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Get all jobs
router.get('/', async (req, res) => {
    try {
        const jobs = await Job.findAll({
            include: [{ model: User, as: 'recruiter', attributes: ['id', 'name', 'email'] }],
            order: [['createdAt', 'DESC']]
        });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get my jobs (Recruiter/Admin)
router.get('/my', auth, async (req, res) => {
    if (req.user.role !== 'recruiter' && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access Denied' });
    }

    try {
        const where = req.user.role === 'admin' ? {} : { postedBy: req.user._id };
        const jobs = await Job.findAll({
            where,
            order: [['createdAt', 'DESC']]
        });
        res.json(jobs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Create a job (Recruiter/Admin only)
router.post('/', auth, async (req, res) => {
    if (req.user.role !== 'recruiter' && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access Denied' });
    }

    try {
        let requirements = req.body.requirements;
        if (typeof requirements === 'string') {
            requirements = requirements
                .split(/\r?\n|,/)
                .map((s) => s.trim())
                .filter(Boolean);
        }
        if (!Array.isArray(requirements)) requirements = [];

        const job = await Job.create({
            title: req.body.title,
            description: req.body.description,
            company: req.body.company,
            location: req.body.location,
            salary: req.body.salary,
            requirements,
            deadline: req.body.deadline,
            postedBy: req.user._id
        });
        res.status(201).json(job);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Apply for a job (Student only)
router.post('/:id/apply', auth, async (req, res) => {
    if (req.user.role !== 'student') {
        return res.status(403).json({ message: 'Access Denied. Only students can apply.' });
    }

    try {
        const existingApplication = await Application.findOne({
            where: {
                jobId: req.params.id,
                applicantId: req.user._id
            }
        });

        if (existingApplication) {
            return res.status(400).json({ message: 'You have already applied for this job.' });
        }

        await Application.create({
            jobId: req.params.id,
            applicantId: req.user._id,
            resume: req.body.resume
        });

        res.status(201).json({ message: 'Application submitted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
