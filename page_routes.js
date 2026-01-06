const express = require("express");
const router = express.Router();

const pageController = require("../controllers/page_controller");

router.get("/", pageController.loginPage);
router.get("/home", pageController.homePage);
router.get("/contact", pageController.contactPage);
router.get("/about", pageController.aboutPage);

module.exports = router;