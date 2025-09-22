const { runAllocationEngine } = require('../services/allocationService');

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
