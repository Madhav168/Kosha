const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
    studentName: { type: String, required: true },
    internshipRole: { type: String, required: true },
    companyName: { type: String, required: true },
    matchScore: { type: Number, required: true },
});

const allocationSchema = new mongoose.Schema({
    runAt: { type: Date, default: Date.now },
    placementsMade: { type: Number, required: true },
    placements: [placementSchema],
});

const Allocation = mongoose.models.Allocation || mongoose.model('Allocation', allocationSchema);

module.exports = Allocation;