const express = require('express');
const User = require('../models/User');

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const users = await User.find().select('-password').limit(20).sort({ createdAt: -1 });
    res.status(200).json({ users });
  } catch (error) {
    console.error('Fetch users error:', error);
    res.status(500).json({ message: 'Unable to fetch users at this time.' });
  }
});

router.get('/roles', (_req, res) => {
  res.status(200).json({
    roles: [
      { key: 'client', label: 'Client', description: 'Access to personal dashboards, calculators, and advisory support.' },
      { key: 'agent', label: 'Agent', description: 'Lead management, onboarding workflows, and training content.' },
      { key: 'admin', label: 'Admin', description: 'Platform oversight, compliance tracking, and content management.' },
    ],
  });
});

module.exports = router;

