const express = require("express");
const { subscribe, getSubscribers } = require("../controllers/newsletterController");

const router = express.Router();

router.route("/").post(subscribe).get(getSubscribers);

module.exports = router;
