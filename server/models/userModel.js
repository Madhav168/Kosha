const mongoose = require('mongoose');

// Schema for individual internship experiences
const internshipExperienceSchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    internRole: { type: String, required: true },
    internDuration: { type: Number, required: true },
});

// Schema for 10th and 12th details
const schoolingSchema = new mongoose.Schema({
    schoolName: { type: String, required: true },
    board: { type: String, required: true },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    year: { type: Number, required: true },
});

const userProfileSchema = new mongoose.Schema({
    // Step 1: Personal Information
    clerkId: { type: String, required: true, unique: true},
    fullName: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    location: { type: String, required: true },
    category: { type: String, required: true },
    email: { type: String, required: true, unique: true },

    // Step 2: Education
    degree: { type: String, required: true },
    college: { type: String, required: true },
    gradYear: { type: Number, required: true },
    cgpa: { type: Number, required: true },
    tenth: { type: schoolingSchema, required: true },
    twelfth: { type: schoolingSchema, required: true },

    // Step 3: Skills & Experience
    skills: { type: [String], required: true },
    pastInternships: { type: String, required: true, enum: ['Yes', 'No'] },
    internships: [internshipExperienceSchema],

    // Step 4: Preferences
    domain: { type: String, required: true },
    prefLocation: { type: String, required: true },
    duration: { type: String, required: true },
    workMode: { type: String, required: true },

    // --- NEW FIELD FOR ALLOCATION ---
    allocatedInternship: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Internship', // This creates a direct link to an Internship document
        default: null      // Default to null, meaning unallocated
    },
    // --- END OF NEW FIELD ---

}, { timestamps: true }); // Adds createdAt and updatedAt timestamps

// The model will interact with the 'users' collection in the database.
const User = mongoose.models.User || mongoose.model('User', userProfileSchema);

module.exports = User;