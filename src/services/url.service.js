const URL = require("../models/url.model");
const shortid = require("shortid");

const createShortId = async (originalUrl) => {
    const shortID = shortid.generate();
    await URL.create({
        shortId: shortID,
        redirectURL: originalUrl,
        visitHistory: []
    });
    return shortID;
};

const updateVisitHistoryAndGetUrl = async (shortId) => {
    return await URL.findOneAndUpdate(
        { shortId },
        { $push: { visitHistory: { timestamp: Date.now() } } }
    );
};

const getAllUrls = async () => {
    return await URL.find({}).sort({ createdAt: -1 });
};

const getUrlAnalytics = async (shortId) => {
    return await URL.findOne({ shortId });
};

module.exports = {
    createShortId,
    updateVisitHistoryAndGetUrl,
    getAllUrls,
    getUrlAnalytics
};
