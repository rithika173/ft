const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/me', auth, async (req, res) => {
    const me = await User.findById(req.user.id).lean();
    if (!me) return res.status(404).json({ error: 'User not found' });
    const { _id, name, email, createdAt } = me;
    res.json({ id: _id, name, email, createdAt });
});

router.put('/me', auth, async (req, res) => {
    const updates = {};
    if (typeof req.body.name === 'string' && req.body.name.trim()) updates.name = req.body.name.trim();
    const me = await User.findByIdAndUpdate(req.user.id, updates, { new: true }).lean();
    if (!me) return res.status(404).json({ error: 'User not found' });
    const { _id, name, email, createdAt } = me;
    res.json({ id: _id, name, email, createdAt });
});

module.exports = router;


