const mongoose = require("mongoose")

const connectToMongoDB = async (url) => {
    try {
        await mongoose.connect(url);
        console.log('MongoDB Connected Successfully');
    } catch (err) {
        console.error('MongoDB Connection Error:', err.message);
        process.exit(1); // Stop the app if DB fails
    }
};

module.exports = connectToMongoDB;
