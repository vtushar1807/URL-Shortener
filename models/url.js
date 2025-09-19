const mongoose = require("mongoose");

//SCHEMA
const urlSchema = new mongoose.Schema({

    shortId:{
        type:String,
        required:true,
        unique:true,
    },

    redirectURL:{
        type:String,
        required:true,
    },

    visitedHistory:[{
        timeStamp:{
            type:Number,
        }
}]
})

//MODELS
const URL = mongoose.model('url', urlSchema);

module.exports = URL;