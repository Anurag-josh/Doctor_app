const express = require('express');
const router = express.Router();
const Report = require('../models/Report');
const Appointment = require('../models/Appointment'); // add this line

// GET all reports
router.get('/', async (req, res) => {
    try {
        const reports = await Report.find().sort({ date: -1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            data: reports
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
});


// CREATE report
router.post('/', async (req, res) => {
    try {

        const report = await Report.create(req.body);

        res.status(201).json({
            success: true,
            data: report
        });

    } catch (err) {

        console.error(err);

        if (err.name === 'ValidationError') {
            const messages = Object.values(err.errors).map(val => val.message);
            return res.status(400).json({ success: false, error: messages });
        }

        res.status(500).json({ success: false, error: 'Server Error' });
    }
});


// GET reports for a specific user (by phone)
router.get('/user/:phone', async (req, res) => {
    try {

        const appointments = await Appointment.find({
            phone: req.params.phone
        });

        const appointmentIds = appointments.map(a => a._id);

        // Also get unique patient names for this phone number
        const patientNames = [...new Set(appointments.map(a => a.patientName))];

        // Find reports that either belong to these appointments OR match the user's name
        // (Assuming admin might put patient name in title or description if they don't link the appointment ID)
        // Since the Report model doesn't explicitly store patientName/phone, we do a best-effort text match for now
        // or check if appointment is linked

        // A better long-term fix is for the Report model to store `patientName` or `phone` directly.
        const reports = await Report.find({
            $or: [
                { appointment: { $in: appointmentIds } },
                // Optional: If admin puts name in title/description
                // { title: { $regex: patientNames.join('|'), $options: 'i' } } 
            ]
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: reports
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            error: "Server error"
        });

    }
});

module.exports = router;