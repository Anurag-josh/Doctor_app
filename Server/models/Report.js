const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title for the report'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },

    description: {
        type: String,
        required: [true, 'Please add a description']
    },

    type: {
        type: String,
        required: true,
        enum: ['Blood Test', 'General Checkup', 'Vaccination', 'Surgery', 'Other']
    },

    appointment: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment',
        required: true
    },

    date: {
        type: Date,
        default: Date.now
    }

}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);