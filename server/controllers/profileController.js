const User = require('../models/userModel.js');
const { clerkClient } = require('@clerk/clerk-sdk-node');

exports.createProfile = async (req, res) => {
    try {
        const formData = req.body;

        const { userId } = req.auth();
        const user = await clerkClient.users.getUser(userId);
        const email = user.emailAddresses[0].emailAddress;

        // --- THIS IS THE FIX ---
        // The old block that did formData.skills.split(',') has been removed.
        // formData.skills is now already a clean array like ["React", "Node.js"] from your form.

        // This logic for internships is still correct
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

        // Create the final user object for the database
        const userProfileData = {
            ...formData,
            email, // Add the verified email from Clerk
            skills: formData.skills || [], // Use the skills array directly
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