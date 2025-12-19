const Contact = require('../models/Contact');

exports.getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.submitContact = async (req, res) => {
    try {
        const { fullName, email, mobile, city } = req.body;
        
        const contact = new Contact({
            fullName,
            email,
            mobile,
            city
        });
        
        await contact.save();
        res.status(201).json({ message: 'Contact form submitted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};