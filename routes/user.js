const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userContollers = require("../controllers/users.js");
const user = require("../models/user.js");

router
    .route("/signup")
    .get(userContollers.renderSignupForm)
    .post(wrapAsync( userContollers.signup))

router
    .route("/login")
    .get(userContollers.renderLoginForm)
    .post(saveRedirectUrl ,passport.authenticate("local", { failureRedirect : '/login', failureFlash : true }), userContollers.login);

router.get("/logout", userContollers.logout);

module.exports = router;