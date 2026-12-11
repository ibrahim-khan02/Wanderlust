const express = require("express");
// passing an object in the Router so that our id from app.js successfully passass to review.js
const router = express.Router({mergeParams:true});
//own created middle ware
const wrapAsync = require("../utils/wrapAsync.js");
// for our database schema validation 
const { listingSchema } = require("../schema.js");
// validation for reviews 
/* const { reviewSchema } = require("../schema.js"); */
// our custom error of express
const ExpressError = require("../utils/ExpressError.js");
const { send } = require("process");
const Listing = require("../models/listing.js");
// for Review route
const Review = require("../models/review.js");
//middleware
const{validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js");
const { createReview } = require("../controllers/reviews.js");

//for controllers route 
const reviewController = require("../controllers/reviews.js");

// Reviews Route(POST)
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.createReview
));


// Reviews delete Route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(reviewController.destroyReview)
);

module.exports = router;
