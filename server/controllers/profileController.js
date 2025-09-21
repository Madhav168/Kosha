const User = require('../models/userModel.js');
const { clerkClient } = require('@clerk/express');

exports.createProfile = async (req, res) => {
    try {
        const formData = req.body;

        // Get the clerkId from the authenticated session
        const { userId } = req.auth();
        
        const user = await clerkClient.users.getUser(userId);
        const email = user.emailAddresses[0].emailAddress;

        // This logic for internships is correct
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

        // --- THIS IS THE UPDATED SECTION ---
        // Create the final user object for the database, including nested schooling data
        const userProfileData = {
            ...formData,
            clerkId: userId,
            email,
            skills: formData.skills || [],
            internships: internships,
            // Create the nested objects to match the schema
            tenth: {
                schoolName: formData.tenthSchool,
                board: formData.tenthBoard,
                percentage: formData.tenthPercentage,
                year: formData.tenthYear,
            },
            twelfth: {
                schoolName: formData.twelfthSchool,
                board: formData.twelfthBoard,
                percentage: formData.twelfthPercentage,
                year: formData.twelfthYear,
            },
        };

        // Clean up the flat properties that are now nested
        delete userProfileData.tenthSchool;
        delete userProfileData.tenthBoard;
        delete userProfileData.tenthPercentage;
        delete userProfileData.tenthYear;
        delete userProfileData.twelfthSchool;
        delete userProfileData.twelfthBoard;
        delete userProfileData.twelfthPercentage;
        delete userProfileData.twelfthYear;
        // --- END OF UPDATE ---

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

exports.getProfile = async (req, res) => {
    try {
        const { userId: clerkId } = req.auth(); // Get clerkId from authenticated session

        // Find the user profile in your DB using the clerkId
        const userProfile = await User.findOne({ clerkId: clerkId });

        if (!userProfile) {
            // If no profile is found, return a 404 status
            return res.status(404).json({ message: 'Profile not found. Please create one.' });
        }

        // If profile is found, return it
        res.status(200).json(userProfile);

    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({
            message: 'Server error while fetching profile.',
            error: error.message,
        });
    }
};

exports.updateProfile = async (req, res) => {
    try {
        const { userId: clerkId } = req.auth();
        const updatedData = req.body;

        // Ensure the email and clerkId cannot be changed
        delete updatedData.email;
        delete updatedData.clerkId;

        // Find the profile by clerkId and update it with the new data.
        // The { new: true } option returns the updated document.
        const updatedProfile = await User.findOneAndUpdate(
            { clerkId: clerkId }, 
            updatedData, 
            { new: true, runValidators: true }
        );

        if (!updatedProfile) {
            return res.status(404).json({ message: 'Profile not found to update.' });
        }

        res.status(200).json(updatedProfile);

    } catch (error) {
        console.error('Error updating profile:', error);
        res.status(500).json({
            message: 'Server error while updating profile.',
            error: error.message,
        });
    }
};