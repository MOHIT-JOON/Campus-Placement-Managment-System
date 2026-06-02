const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role, profile } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role,
            profile: profile || {}
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check if user exists
        const user = await User.findOne({ where: { email } });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        // Validate password
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) return res.status(400).json({ message: 'Invalid credentials' });

        // Create token
        const token = jwt.sign({ _id: user.id, role: user.role }, process.env.JWT_SECRET);

        res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, profile: user.profile || {} } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findByPk(req.user._id, {
            attributes: ['id', 'name', 'email', 'role', 'profile']
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.put('/me', auth, async (req, res) => {
    try {
        const user = await User.findByPk(req.user._id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
        const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
        const profile = req.body.profile && typeof req.body.profile === 'object' ? req.body.profile : {};

        if (name) user.name = name;

        if (email && email !== user.email) {
            const exists = await User.findOne({ where: { email } });
            if (exists) return res.status(400).json({ message: 'Email already exists' });
            user.email = email;
        }

        user.profile = profile;
        await user.save();

        res.json({ id: user.id, name: user.name, email: user.email, role: user.role, profile: user.profile || {} });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
