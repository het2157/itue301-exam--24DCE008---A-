const { appointments } = require('../data/data');

exports.getAppointments = (request, response) => {
  response.status(200).json(appointments);
};

exports.createAppointment = (request, response) => {
  const { patientName, doctorName, date, timeSlot, status = 'pending' } = request.body;

  if (!patientName || !doctorName || !date || !timeSlot) {
    const error = new Error('patientName, doctorName, date, and timeSlot are required');
    error.statusCode = 400;
    throw error;
  }

  const appointment = {
    id: appointments.length + 1,
    patientName,
    doctorName,
    date,
    timeSlot,
    status,
  };

  appointments.push(appointment);
  response.status(201).json(appointment);
};
