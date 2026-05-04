const urlService = require("../services/url.service");
const config = require("../config/env.config")


async function handleGenerateNewShortURL(req,res){
    try{
    const body = req.body;
    if(!body.url) return res.status(400).json({error:"url is required"})
     const shortID = await urlService.createShortId(body.url);
   return res.render("home",{shortId:shortID , baseUrl : config.BASE_URL})
}catch (error) {
        console.error("Error in handleGenerateNewShortURL:", error);
        return res.status(500).render("home", { error: "Internal Server Error" });
    }
}

async function handleGetShortURL(req,res){
    try{
    const shortId = req.params.shortId;
    const entry = await urlService.updateVisitHistoryAndGetUrl(shortId)
    if (!entry)  return res.status(404).render("home", { error: "URL not found" });
     return res.redirect(entry.redirectURL);
    }catch (error) {
        console.error("Error in handleGetShortURL:", error);
        return res.status(500).render("home", { error: "Failed to redirect" });
    }
}

async function handleGetAnalytics(req,res){
    try{
    const shortId = req.params.shortId;
    const entry = await urlService.getUrlAnalytics(shortId);
    if (!entry) return res.status(404).json({ error: "URL not found" });
    return res.json({totalClicks : entry.visitHistory.length, analytics:entry.visitHistory})
}catch (error) {
        console.error("Error in handleGetAnalytics:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

module.exports = {
    handleGenerateNewShortURL,
    handleGetShortURL,
    handleGetAnalytics
}