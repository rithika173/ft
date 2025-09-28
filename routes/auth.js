const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/signup', async (req, res) => {
    try {
        const { name, email, password, height, weight } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: 'name, email, password required' });
        }
        const exists = await User.findOne({ email: email.toLowerCase() });
        if (exists) {
            return res.status(409).json({ message: 'Email already registered' });
        }
        const passwordHash = await bcrypt.hash(password, 10);
        const newUser = await User.create({ 
            name, 
            email: email.toLowerCase(), 
            passwordHash,
            height: height || null,
            weight: weight || null
        });
        const token = jwt.sign({ id: newUser._id, email: newUser.email }, process.env.JWT_SECRET || 'dev_secret_change_me', { expiresIn: '7d' });
        return res.status(201).json({ token, user: { id: newUser._id, name: newUser.name, email: newUser.email, height: newUser.height, weight: newUser.weight } });
    } catch (err) {
        console.error('Signup error:', err);
        return res.status(500).json({ message: 'Registration failed' });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'email and password required' });
        }
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'dev_secret_change_me', { expiresIn: '7d' });
        return res.json({ token, user: { id: user._id, name: user.name, email: user.email, height: user.height, weight: user.weight } });
    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({ message: 'Login failed' });
    }
});

// Get current user endpoint
router.get('/me', async (req, res) => {
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ message: 'No token provided' });
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'dev_secret_change_me');
        const user = await User.findById(decoded.id);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        
        return res.json({ user: { id: user._id, name: user.name, email: user.email, height: user.height, weight: user.weight } });
    } catch (err) {
        console.error('Get user error:', err);
        return res.status(401).json({ message: 'Invalid token' });
    }
});

module.exports = router;


