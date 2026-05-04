const urlService = require("../services/url.service");
const config = require("../config/env.config");

const handleRenderHome = async (req, res) => {
    try {
        return res.render("home", {
            baseUrl: config.BASE_URL
        });
    } catch (error) {
        console.error("Error rendering home:", error);
        return res.status(500).send("Internal Server Error");
    }
};

module.exports = {
    handleRenderHome
};
