const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const config = {
    PORT: process.env.PORT || 8081,
    MONGO_URI: process.env.MONGO_URI,
    // Defensive check for BASE_URL
    BASE_URL: process.env.BASE_URL || `http://localhost:${process.env.PORT || 8081}`,
    NODE_ENV: process.env.NODE_ENV || 'development'
};

// Validate critical variables immediately
if (!config.MONGO_URI) {
    console.error("ERROR: MONGO_URI is missing in .env file");
    process.exit(1);
}

module.exports = config;