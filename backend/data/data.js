const doctors = require('./doctors');

module.exports = {
  doctors,
  appointments: [
    {
      id: 1,
      patientName: 'Aarav Sharma',
      doctorName: 'Dr. Priya Patel',
      date: '2026-08-20',
      timeSlot: '10:00 AM - 10:30 AM',
      status: 'confirmed',
    },
  ],
};
