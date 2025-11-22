const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Agent = require('../models/Agent');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

router.post('/register', async (req, res) => {
  try {
    const { fullName, email, password, role = 'client', organization } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: 'Full name, email, and password are required.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role,
      organization,
    });

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

    res.status(201).json({
      message: 'Registration successful.',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Unable to register user at this time.' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'Account not found.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

    res.status(200).json({
      message: 'Login successful.',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Unable to process login at this time.' });
  }
});

// Agent Registration
router.post('/agent/register', async (req, res) => {
  try {
    const { username, password, pan, contactNo } = req.body;

    if (!username || !password || !pan || !contactNo) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const existingAgent = await Agent.findOne({ username });
    if (existingAgent) {
      return res.status(409).json({ message: 'Username already exists.' });
    }

    const existingPan = await Agent.findOne({ pan });
    if (existingPan) {
      return res.status(409).json({ message: 'An account with this PAN already exists.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const agent = await Agent.create({
      username: username.toLowerCase(),
      password: hashedPassword,
      pan: pan.toUpperCase(),
      contactNo,
    });

    const token = jwt.sign({ id: agent._id, role: 'agent' }, JWT_SECRET, { expiresIn: '1d' });

    res.status(201).json({
      message: 'Agent registration successful.',
      token,
      agent: {
        id: agent._id,
        username: agent.username,
        pan: agent.pan,
        contactNo: agent.contactNo,
      },
    });
  } catch (error) {
    console.error('Agent registration error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Invalid data format.' });
    }
    res.status(500).json({ message: 'Unable to register agent at this time.' });
  }
});

// Agent Login
router.post('/agent/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' });
    }

    const agent = await Agent.findOne({ username: username.toLowerCase() });
    if (!agent) {
      return res.status(404).json({ message: 'Agent account not found.' });
    }

    if (!agent.isActive) {
      return res.status(403).json({ message: 'Agent account is inactive.' });
    }

    const isMatch = await bcrypt.compare(password, agent.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign({ id: agent._id, role: 'agent' }, JWT_SECRET, { expiresIn: '1d' });

    res.status(200).json({
      message: 'Login successful.',
      token,
      agent: {
        id: agent._id,
        username: agent.username,
        pan: agent.pan,
        contactNo: agent.contactNo,
      },
    });
  } catch (error) {
    console.error('Agent login error:', error);
    res.status(500).json({ message: 'Unable to process login at this time.' });
  }
});

module.exports = router;

