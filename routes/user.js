const express = require("express");
const router =  express.Router();
const User = require("../models/user.js");
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync");
const {saveRedirectUrl} = require("../middleware.js");

//controller link 
const userController = require("../controllers/user.js");


//router route
router.route("/signup")
.get(userController.rendersignup)
.post(wrapAsync(userController.signup));


router.route("/login")
.get(userController.renderLogin)
.post(saveRedirectUrl,passport.authenticate("local", {failureRedirect:'/login',failureFlash:true}),userController.login);


/* router.get("/signup",userController.rendersignup); */
/* router.post("/signup",wrapAsync(userController.signup)); */

// for login ie -> stayying logged in 
/* router.get("/login",userController.renderLogin); */
//for users info storing

/* router.post("/login",saveRedirectUrl,passport.authenticate("local", {failureRedirect:'/login',failureFlash:true}),userController.login); */

// for logout operation 
router.get("/logout",userController.logout);



module.exports = router;

