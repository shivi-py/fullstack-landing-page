const Project = require('../models/Project');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// Get all projects
exports.getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({ createdAt: -1 });
        res.json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Add new project with image cropping
exports.addProject = async (req, res) => {
    try {
        const { name, description } = req.body;
        
        // Image cropping to 450x350
        const croppedImageName = `cropped-${Date.now()}.jpg`;
        const outputPath = path.join(__dirname, '../uploads', croppedImageName);
        
        await sharp(req.file.path)
            .resize(450, 350, {
                fit: 'cover',
                position: 'center'
            })
            .toFile(outputPath);
        
        // Delete original file
        fs.unlinkSync(req.file.path);
        
        const project = new Project({
            name,
            description,
            image: croppedImageName
        });
        
        await project.save();
        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete project
exports.deleteProject = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        
        // Delete image file
        const imagePath = path.join(__dirname, '../uploads', project.image);
        if (fs.existsSync(imagePath)) {
            fs.unlinkSync(imagePath);
        }
        
        await Project.findByIdAndDelete(req.params.id);
        res.json({ message: 'Project deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};