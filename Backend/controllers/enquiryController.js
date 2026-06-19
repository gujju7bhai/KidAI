// controllers/enquiryController.js
const Enquiry = require('../models/enquiryModel');

const createEnquiry = async (req, res) => {


    const { studentName, age, email, phone, message } = req.body

    try {
        const newEnquiry = await Enquiry.create({ studentName, age, email, phone, message });

        res.status(201).json({ 
            success: true, 
            message: 'Enquiry submitted successfully!',
            data: newEnquiry
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

module.exports = { createEnquiry };