const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'smartstudent123', { expiresIn: '7d' });

exports.register = async (req, res) => {
  try {
    const { name, email, password, role = 'Student' } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email, and password.' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
    });

    res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Unable to create account right now.' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const clientIp = req.headers['x-forwarded-for'] || req.ip || 'unknown';

    if (!email || !password) {
      console.warn('[AUTH] Login attempt missing credentials', {
        email: email || 'missing',
        ip: clientIp,
        timestamp: new Date().toISOString(),
      });
      return res.status(400).json({ success: false, message: 'Please enter your email and password.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      console.warn('[AUTH] Login failed: user not found', {
        email: normalizedEmail,
        ip: clientIp,
        timestamp: new Date().toISOString(),
      });
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.warn('[AUTH] Login failed: invalid password', {
        userId: user._id.toString(),
        email: normalizedEmail,
        ip: clientIp,
        timestamp: new Date().toISOString(),
      });
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    console.log('[AUTH] Login successful', {
      userId: user._id.toString(),
      email: user.email,
      role: user.role,
      ip: clientIp,
      timestamp: new Date().toISOString(),
    });

    res.json({
      success: true,
      message: 'Login successful.',
      token: generateToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Unable to login right now.' });
  }
};
