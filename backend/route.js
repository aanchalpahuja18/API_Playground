const express = require("express");
const router = express.Router();

const {handleRequests} = require("./controllers/handleRequests")


router.get("/playground", handleRequests)


module.exports = router;