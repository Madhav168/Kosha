const mongoose = require('mongoose');

// --- Main Internship Schema ---
const internshipSchema = new mongoose.Schema({
    // Nested object for all company-related details
    companyDetails: {
        name: { type: String, required: true },
        industry: { type: String, required: true }, // e.g., IT, Finance, Healthcare
        about: { type: String, required: true }, // Company description
        website: { type: String }, // Optional company website URL
        logoUrl: { type: String, default: '/default-logo.png' } // Company logo
    },

    // Internship Role Details
    role: { type: String, required: true }, // e.g., "Frontend Developer Intern"
    description: { type: String, required: true }, // Detailed role description
    responsibilities: { type: [String], default: [] }, // Key day-to-day tasks
    requiredSkills: { type: [String], required: true }, // e.g., ['React', 'Python']
    
    // Eligibility Criteria
    minQualification: { type: String, required: true }, // e.g., "B.Tech CSE, 3rd Year+", "MBA"
    minCGPA: { type: Number, default: 0, min: 0, max: 10 }, // CGPA cutoff if any

    // Internship Logistics
    location: { type: String, required: true },
    workMode: { type: String, enum: ['On-site', 'Remote', 'Hybrid'], required: true },
    duration: { type: String, required: true }, // e.g., "3 Months", "6 Months"
    stipend: { type: Number, default: 0, min: 0 }, // Stipend per month
    capacity: { type: Number, required: true, min: 1 }, // Number of open positions

    // Fairness / Affirmative Action (as per problem statement)
    preferredCategories: { 
        type: [String], 
        default: [] // e.g., ['SC', 'ST', 'OBC', 'Rural', 'Aspirational District']
    },
    allowPastInterns: { type: Boolean, default: true },

    // Metadata
    postedAt: { type: Date, default: Date.now },
    deadline: { type: Date, required: true },
});

// Avoid recompiling the model if it's already defined
const Internship = mongoose.models.Internship || mongoose.model('Internship', internshipSchema);

module.exports = Internship;
