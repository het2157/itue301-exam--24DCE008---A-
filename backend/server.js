require('dotenv').config();
const express = require('express');
const cors = require('cors');
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');
const connectDatabase = require('./config/db');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const mongoRoutes = require('./routes/mongoRoutes');

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use(requestLogger);
app.use('/api/v1/doctors', doctorRoutes);
app.use('/api/v1/appointments', appointmentRoutes);
app.use('/api/v1/mongo', mongoRoutes);
app.use(errorHandler);

connectDatabase().catch((error) => {
  console.error(`MongoDB connection failed: ${error.message}`);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
