require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const doctors = require('./doctors');

async function seedDoctors() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is not configured');
  }

  await mongoose.connect(process.env.MONGO_URI);
  await Doctor.bulkWrite(doctors.map((doctor) => ({
    updateOne: {
      filter: { email: doctor.email },
      update: {
        name: doctor.name,
        email: doctor.email,
        specialisation: doctor.specialisation,
        available: doctor.available,
      },
      upsert: true,
    },
  })));

  console.log(`${doctors.length} doctors seeded into MongoDB`);
  await mongoose.disconnect();
}

seedDoctors().catch(async (error) => {
  console.error(`Doctor seeding failed: ${error.message}`);
  await mongoose.disconnect();
  process.exit(1);
});