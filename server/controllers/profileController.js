// CHANGE #1: Import the User model and clerkClient
const User = require('../models/userModel.js');
const { clerkClient } = require('@clerk/clerk-sdk-node');

exports.createProfile = async (req, res) => {
    try {
        const formData = req.body;

        // CHANGE #2: Use the new req.auth() function
        const { userId } = req.auth(); 
        
        // This line is now optional if you only need the email for the DB
        const user = await clerkClient.users.getUser(userId);

        // Extract Clerk email
        const email = user.emailAddresses[0].emailAddress;

        // Convert skills string → array
        const skillsArray = formData.skills
            ? formData.skills.split(',').map(skill => skill.trim())
            : [];

        // Internships array
        const internships = [];
        if (formData.pastInternships === 'Yes' && formData.numInternships > 0) {
            for (let i = 0; i < formData.numInternships; i++) {
                if (formData[`companyName${i}`]) {
                    internships.push({
                        companyName: formData[`companyName${i}`],
                        internRole: formData[`internRole${i}`],
                        internDuration: formData[`internDuration${i}`],
                    });
                }
            }
        }

        // Final user object
        const userProfileData = {
            ...formData,
            email,
            skills: skillsArray,
            internships: internships,
        };

        const newUser = new User(userProfileData);
        await newUser.save();

        res.status(201).json({
            message: 'Profile created successfully!',
            data: newUser,
        });
    } catch (error) {
        console.error('Error creating profile:', error);
        res.status(500).json({
            message: 'Server error while creating profile.',
            error: error.message,
        });
    }
};