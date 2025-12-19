const Client = require('../models/Client');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

exports.getClients = async (req, res) => {
    try {
        const clients = await Client.find().sort({ createdAt: -1 });
        res.json(clients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addClient = async (req, res) => {
    try {
        const { name, designation, description } = req.body;
        
        // Image cropping
        const croppedImageName = `client-${Date.now()}.jpg`;
        const outputPath = path.join(__dirname, '../uploads', croppedImageName);
        
        await sharp(req.file.path)
            .resize(200, 200, {
                fit: 'cover',
                position: 'center'
            })
            .toFile(outputPath);
        
        fs.unlinkSync(req.file.path);
        
        const client = new Client({
            name,
            designation,
            description,
            image: croppedImageName
        });
        
        await client.save();
        res.status(201).json(client);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteClient = async (req, res) => {
    try {
        await Client.findByIdAndDelete(req.params.id);
        res.json({ message: 'Client deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};