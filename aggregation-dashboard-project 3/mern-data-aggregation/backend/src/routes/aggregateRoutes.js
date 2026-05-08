const express = require('express');
const Student = require('../models/Student');

const router = express.Router();

// GET /api/aggregate/groups
// Uses $bucket to group students into mark ranges
router.get('/groups', async (req, res) => {
  try {
    const result = await Student.aggregate([
      {
        $bucket: {
          groupBy: '$marks',
          boundaries: [0, 41, 71, 101],
          default: 'Other',
          output: {
            count: { $sum: 1 },
            students: { $push: { name: '$name', marks: '$marks', regNo: '$regNo' } },
          },
        },
      },
      {
        $project: {
          _id: 0,
          range: {
            $switch: {
              branches: [
                { case: { $eq: ['$_id', 0]  }, then: '0-40'  },
                { case: { $eq: ['$_id', 41] }, then: '41-70' },
                { case: { $eq: ['$_id', 71] }, then: '71-100' },
              ],
              default: 'Other',
            },
          },
          count: 1,
          students: 1,
        },
      },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/aggregate/sorted
// Uses $sort + $project to return only name and marks
router.get('/sorted', async (req, res) => {
  try {
    const result = await Student.aggregate([
      { $sort: { marks: -1 } },
      { $project: { _id: 0, name: 1, marks: 1, regNo: 1 } },
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/aggregate/stats
// Uses $group to compute total, average, highest, lowest
router.get('/stats', async (req, res) => {
  try {
    const result = await Student.aggregate([
      {
        $group: {
          _id: null,
          total:   { $sum: 1 },
          average: { $avg: '$marks' },
          highest: { $max: '$marks' },
          lowest:  { $min: '$marks' },
        },
      },
      {
        $project: {
          _id: 0,
          total: 1,
          average: { $round: ['$average', 1] },
          highest: 1,
          lowest: 1,
        },
      },
    ]);
    res.json(result[0] || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
