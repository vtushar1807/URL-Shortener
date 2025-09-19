const express = require("express");
const router = express.Router();
const {handleGetShortURL} = require("../controllers/url")

router.post("/", handleGetShortURL);


module.exports = router;