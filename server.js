const app =require("./src/app")
const connectToMongoDB = require("./src/config/db.config")
const config = require("./src/config/env.config")

// 1. Connect to DB
connectToMongoDB(config.MONGO_URI).then(() => {
    // 2. Start Server only after DB is ready
    app.listen(config.PORT, () => {
        console.log(`Server is running on port: ${config.PORT}`);
        console.log(`Mode: ${config.NODE_ENV}`);
    });
});