const express = require('express');
const {
    getAppointments,
    getAppointment,
    createAppointment,
    updateAppointment,
    deleteAppointment,
    getAppointmentsByUser
} = require('../controllers/appointmentController');

const router = express.Router();

router
    .route('/')
    .get(getAppointments)
    .post(createAppointment);

// Route for mobile app to fetch user appointments by phone
router
    .route('/user/:phone')
    .get(getAppointmentsByUser);

router
    .route('/:id')
    .get(getAppointment)
    .put(updateAppointment)
    .delete(deleteAppointment);

module.exports = router;
