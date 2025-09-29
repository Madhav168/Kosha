// server/controllers/healthController.js

exports.pingServer = (req, res) => {
    // This function's only job is to send a success response.
    console.log("✅ Server received a wakeup ping!");
    res.status(200).json({ status: 'awake', message: 'Server is running.' });
};