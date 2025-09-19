const {nanoid} = require("nanoid");
const URL = require("../models/url");
const path = require("path");


async function handleGetShortURL(req,res){
    const shortID = nanoid(8);
    const body = req.body;
    
    if(!body.url) return res.status(400).json({msg:"URL is Required"});

    await URL.create({
        shortId:shortID,
        redirectURL:body.url,
        visitedHistory:[]
    })
    // res.status(201).json({status:"Success", msg:`Short URL for ${body.url} is ${shortID}`});
   res.status(301).redirect("/");
}

async function handleRedirectURLFn(req,res){
    
    try{
        const shortID = req.params.short;
        const entry = await URL.findOneAndUpdate({shortId:shortID}, {$push:{visitedHistory:{timeStamp:Date.now()}}});

        if(!entry) 
            return res.status(400).json({msg:"URL Not Found"});
        else 
            return res.redirect(entry.redirectURL);

    } catch(error){
        res.status(500).json({msg:"Internal Server Error"});
    }
}

async function handleURLAnalyticsFn(req, res){

    try {
        const shortID = req.params.short;
    const url = await URL.findOne({shortId:shortID});

    if(!url) return res.status(400).json({msg:"URL Not Found"});
    else return res.status(200).json({
        totalVisits:url.visitedHistory.length,
        analytics:url.visitedHistory
    })
    } catch (error) {
        return res.status(500).json({msg:"Internal Server Error"});
    }
}

module.exports = {
     handleGetShortURL,
     handleRedirectURLFn,
     handleURLAnalyticsFn
}