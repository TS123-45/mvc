const express = require("express");
const router = express.Router();
const uploadController = require("../controllers/upload_controller");

router.get("/pdffile", uploadController.pdfPage);
router.get("/jpgfile", uploadController.jpgPage);

module.exports = router;