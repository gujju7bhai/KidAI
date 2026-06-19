// models/enquiryModel.js
const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema(
    {
        studentName: { type: String, required: true },
        age: { type: Number, required: true },       // Added age
        email: { type: String, required: true },
        phone: { type: String, required: true },     // Added phone (String is safer)
        message: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Enquiry', enquirySchema);