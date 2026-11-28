const mongoose = require('mongoose');

// Define the structure of an assignment document.
const assignmentSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    course: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    status: {
        type: String,
        enum: ['Not Started', 'In Progress', 'Completed'],
        default: 'Not Started'
    }
});

// Export the Assignment model.
module.exports = mongoose.model('Assignment', assignmentSchema);