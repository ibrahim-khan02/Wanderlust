const express = require("express");
const router = express.Router();
//own created middle ware
const wrapAsync = require("../utils/wrapAsync.js");
// for our database schema validation 
/* const { listingSchema } = require("../schema.js"); */
// validation for reviews 
const { reviewSchema } = require("../schema.js");
// our custom error of express
/* const ExpressError = require("../utils/ExpressError.js"); */
const { send } = require("process");
const Listing = require("../models/listing.js");
// for Review route
const Review = require("../models/review.js");
//for authentication middleware 
const {isLoggedIn,isOwner,validateListing} = require("../middleware.js");
//cloudinary 
const { CloudinaryStorage } = require('multer-storage-cloudinary');
// multer for data parcing form 
const multer =require("multer");
// for cloud purpose 
const {storage} = require("../cloudConfig.js");
const upload = multer({storage});




// from controllers website 
const listingController = require("../controllers/listings.js");






// to write routes into more compact way to avoid duplicate and typing errors 
router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
); 
/* .post(,(req,res)=>
{
    res.send(req.file);
});
 */
// new route purposely kept upper 
router.get("/new", isLoggedIn,listingController.renderNewForm);

//for the id route
router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing)
);




//  Create route -> Index Route 
 /* router.get("/",wrapAsync(listingController.index)); */


 // kept above readd route because first it create add and then it will check for id
 // Update route -> new 


 

 // Read route -> show route
/* router.get("/:id",wrapAsync(listingController.showListing)
); */




// display info on page  after the Update route 
/* router.post("/",validateListing,wrapAsync(listingController.createListing)
); */

// Edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.editListing)
);

// EDIT route display on page update route
/* router.put("/:id",validateListing, wrapAsync(listingController.updateListing)
); */

//Delete Route 
/* router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.destroyListing)
); */

module.exports = router;