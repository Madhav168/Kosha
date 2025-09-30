const User = require('../models/userModel.js');
const Internship = require('../models/internshipModel.js');
const { calculateMatchScores } = require('./matchingService.js');
const Allocation = require('../models/allocationModel.js');

exports.runAllocationEngine = async () => {
    // 1. Fetch all unallocated users and all internships with capacity
    const usersToAllocate = await User.find({ allocatedInternship: null }).lean();
    const allInternships = await Internship.find({ capacity: { $gt: 0 } }).lean();

    // --- THIS IS THE KEY CHANGE ---
    // We create a map to track the *remaining* capacity of each internship during the process.
    const internshipCapacityMap = new Map();
    allInternships.forEach(internship => {
        internshipCapacityMap.set(internship._id.toString(), internship.capacity);
    });

    // 2. Generate a master score list
    let masterScoreList = [];
    for (const user of usersToAllocate) {
        const simplifiedUser = {
            cgpa: user.cgpa, skills: user.skills, prefLocation: user.prefLocation,
            domain: user.domain, workMode: user.workMode, duration: user.duration,
            category: user.category, pastInternships: user.pastInternships,
        };
        // We score against all internships, not just those with current capacity
        const scoredInternships = calculateMatchScores(simplifiedUser, allInternships);
        
        for (const scored of scoredInternships) {
            masterScoreList.push({
                userId: user._id,
                userFullName: user.fullName,
                internshipId: scored._id,
                internshipRole: scored.role,
                companyName: scored.companyDetails.name,
                score: scored.matchScore,
            });
        }
    }

    // 3. Sort by best match first
    masterScoreList.sort((a, b) => b.score - a.score);

    // 4. Allocate iteratively
    const allocatedUserIds = new Set();
    const placements = [];

    for (const match of masterScoreList) {
        const userIdStr = match.userId.toString();
        const internshipIdStr = match.internshipId.toString();
        
        const remainingCapacity = internshipCapacityMap.get(internshipIdStr);

        // Check if user is already placed AND if the internship still has open slots
        if (!allocatedUserIds.has(userIdStr) && remainingCapacity > 0) {
            
            // --- Make the allocation! ---
            await User.findByIdAndUpdate(match.userId, {
                allocatedInternship: match.internshipId
            });

            // Update state for this run
            internshipCapacityMap.set(internshipIdStr, remainingCapacity - 1); // Decrement capacity
            allocatedUserIds.add(userIdStr);
            placements.push({
                studentName: match.userFullName,
                internshipRole: match.internshipRole,
                companyName: match.companyName,
                matchScore: match.score,
            });
        }
    }
    
    // After the loop, update the capacity in the actual database
    for(const [internshipId, remainingCapacity] of internshipCapacityMap.entries()){
        const originalInternship = allInternships.find(i => i._id.toString() === internshipId);
        if (originalInternship && originalInternship.capacity !== remainingCapacity) {
             await Internship.findByIdAndUpdate(internshipId, { capacity: remainingCapacity });
        }
    }

     if (placements.length > 0) {
        const newAllocation = new Allocation({
            placementsMade: placements.length,
            placements: placements,
        });
        await newAllocation.save();
    }

    return {
        placementsMade: placements.length,
        placements: placements,
    };
};