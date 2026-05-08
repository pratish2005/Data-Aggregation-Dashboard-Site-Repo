const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name:    { type: String, required: true, trim: true },
    regNo:   { type: String, required: true, unique: true, trim: true },
    marks:   { type: Number, required: true, min: 0, max: 100 },
    address: { type: String, trim: true },
    email:   { type: String, lowercase: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
