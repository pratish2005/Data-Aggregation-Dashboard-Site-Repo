const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const aggregateRoutes = require('./routes/aggregateRoutes');
const { seedData } = require('./seed/seedData');

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');
    await seedData();
  })
  .catch((err) => console.error('MongoDB error:', err));

app.use('/api/aggregate', aggregateRoutes);

module.exports = app;
