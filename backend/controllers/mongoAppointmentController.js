const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');

exports.createMongoAppointment = async (request, response, next) => {
  try {
    const {
      patientName,
      patientEmail,
      doctorName,
      date,
      timeSlot,
      status,
      reason,
    } = request.body;

    if (!patientName || !patientEmail || !doctorName || !date || !timeSlot) {
      const error = new Error('patientName, patientEmail, doctorName, date, and timeSlot are required');
      error.statusCode = 400;
      throw error;
    }

    const patient = await Patient.findOneAndUpdate(
      { email: patientEmail },
      { name: patientName, email: patientEmail },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );
    const doctor = await Doctor.findOneAndUpdate(
      { name: doctorName },
      { name: doctorName, specialisation: 'General Medicine' },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );
    const appointment = await Appointment.create({
      patientId: patient._id,
      doctorId: doctor._id,
      date,
      timeSlot,
      status,
      reason,
    });

    response.status(201).json({
      ...appointment.toObject(),
      patientName: patient.name,
      doctorName: doctor.name,
    });
  } catch (error) {
    next(error);
  }
};

exports.getMongoAppointments = async (request, response, next) => {
  try {
    const appointments = await Appointment.find()
      .populate('patientId', 'name email phone bloodGroup age')
      .populate('doctorId', 'name email specialisation available')
      .sort({ createdAt: -1 });

    response.status(200).json(appointments);
  } catch (error) {
    next(error);
  }
};