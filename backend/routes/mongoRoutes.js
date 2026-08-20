const express = require('express');
const {
	createMongoAppointment,
	getMongoAppointments,
} = require('../controllers/mongoAppointmentController');

const router = express.Router();

router.get('/appointments', getMongoAppointments);
router.post('/appointments', createMongoAppointment);

module.exports = router;