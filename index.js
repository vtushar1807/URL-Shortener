require("dotenv").config();
const express = require("express");
const app = express();
const {connectMongoDB} = require("./connection")
const {handleRedirectURLFn, handleURLAnalyticsFn} = require("./controllers/url")
const urlRouter = require("./routes/url");
const path = require("path");
const staticRoute = require("./routes/staticRouter");

app.set("view engine", "ejs");              //Telling express which view engine i am using
app.set('views', path.resolve('./views'));  //Telling express that my all EJS files will be in 'views' folder

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(express.static(path.resolve('./public')));



//Connection
// connectMongoDB('mongodb://127.0.0.1:27017/url-shortner-practice')
connectMongoDB(`${process.env.MONGO_URL}/url-shortner-practice`)
   .then(() => console.log("MongoDB Connected"))
   .catch((err) => console.log("MongoDB not Connected"));


app.use("/url", urlRouter);
app.use("/", staticRoute);

app.get("/analytics/:short", handleURLAnalyticsFn);
app.get("/url/:short", handleRedirectURLFn);

app.listen(2016, (err)=>{
    if(err)
        console.log("Error : ",err);
    else
        console.log("Server  started at PORT 2016"); 
})