const express = require("express");
const router = express.Router();
const updateController = require("../controllers/update_controller");

router.get("/message/content", updateController.contentPage);
router.get("/message/theory", updateController.theoryPage);

module.exports = router;