const express = require("express");
const wrapAsync = require("../../utils/wrapAsync");
const router = express.Router();
const multer = require("multer");
const {isLoggedIn,validateEnrollment,validateProgress,validateId} = require("../../middleware.js");
const enrollments = require("../../controllers/api/enrollments.js");

const upload = multer();

router.post("/",isLoggedIn,upload.none(),validateEnrollment,wrapAsync(enrollments.create));

router.get("/me",isLoggedIn,wrapAsync(enrollments.mine));

router.get("/:id",isLoggedIn,validateId("Course"),wrapAsync(enrollments.show));
router.post("/:id/progress",isLoggedIn,validateId("Course"),validateProgress,wrapAsync(enrollments.progress));

module.exports = router;
