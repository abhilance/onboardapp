const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// POST /api/user/pay  — simulate payment
router.post('/pay', protect, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { hasPaid: true },
      { new: true }
    );

    res.json({
      message: 'Payment successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        hasPaid: user.hasPaid,
        isOnboarded: user.isOnboarded,
        onboarding: user.onboarding,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/user/onboarding  — save onboarding answers
router.post(
  '/onboarding',
  protect,
  [
    body('collegeName').trim().notEmpty().withMessage('College name is required'),
    body('graduationYear').trim().notEmpty().withMessage('Graduation year is required'),
    body('careerGoal').trim().notEmpty().withMessage('Career goal is required'),
  ],
  async (req, res) => {
    // Must have paid first
    if (!req.user.hasPaid) {
      return res.status(403).json({ message: 'Payment required before onboarding' });
    }

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ message: errors.array()[0].msg });
    }

    const { collegeName, graduationYear, careerGoal } = req.body;

    try {
      const user = await User.findByIdAndUpdate(
        req.user._id,
        {
          isOnboarded: true,
          onboarding: {
            collegeName,
            graduationYear,
            careerGoal,
            completedAt: new Date(),
          },
        },
        { new: true }
      );

      res.json({
        message: 'Onboarding complete',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          hasPaid: user.hasPaid,
          isOnboarded: user.isOnboarded,
          onboarding: user.onboarding,
        },
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  }
);

module.exports = router;
