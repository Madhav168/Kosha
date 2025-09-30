const { runAllocationEngine } = require('../services/allocationService');
const Allocation = require('../models/allocationModel.js');

exports.runAllocation = async (req, res) => {
    try {
        // Running the engine can take time, so it's an async operation
        const result = await runAllocationEngine();
        
        res.status(200).json({
            message: "Allocation engine run completed successfully.",
            ...result,
        });
    } catch (error) {
        console.error('Error running allocation engine:', error);
        res.status(500).json({ message: 'Server error during allocation.' });
    }
};

exports.getAllocationHistory = async (req, res) => {
    try {
        // Find all allocation runs and sort by the most recent first
        const history = await Allocation.find({}).sort({ runAt: -1 });
        res.status(200).json(history);
    } catch (error) {
        console.error('Error fetching allocation history:', error);
        res.status(500).json({ message: 'Server error while fetching history.' });
    }
};