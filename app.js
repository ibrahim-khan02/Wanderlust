//basic code setup packages 
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const { CloudinaryStorage } = require('multer-storage-cloudinary');
// for env file and for backend
if(process.env.NODE_ENV !="production")
   {
      require('dotenv').config();

   } 

//console.log(process.env.secret);
// for ejs setup
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
// for authentication requiring our passports 
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
// for session implement 
const session = require("express-session");
// always keep the below line after session 
const MongoStore = require('connect-mongo').default;


//for dns 
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const dbUrl = process.env.ATLASDB_URL;

const store = MongoStore.create({
   mongoUrl:dbUrl,
   crypto:{
      secret:'mysupersecret',
   },
   touchAfter:24*3600,
});

store.on("error",()=>
{
   console.log("error in mongo Session store");
});

// for sessionsoptions 
const sessionOptions ={
   store,
   secret : "mysupersecretcode",
   resave : false,
   saveUninitialized : true,
   cookie : {
      expires: Date.now() + 7 *24 * 60 * 60 * 1000,
      maxAge : 7 * 24 * 60 * 60 * 1000,
      httpOnly : true,
   }
};


// flash implementation 
const flash = require("connect-flash");

// to use sessions
app.use(session(sessionOptions));
// to use flash 
app.use(flash());
// implement authetication routes after session and flash routes 

app.use( passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// accessing our middleware
app.use((req,res,next) =>
{
   res.locals.success = req.flash("success");
   res.locals.error = req.flash("error");
   res.locals.currUser = req.user;

   //console.log(success);
   next();
})






// for post operations like to edit and display 
const methodOverride = require('method-override');
app.use(methodOverride("_method"));

// for designing pages ejs-mate
const ejsMate = require("ejs-mate");
app.engine('ejs', ejsMate);

//accessing public folder for styling
app.use(express.static(path.join(__dirname, "/public")));


//own created middle ware
const wrapAsync = require("./utils/wrapAsync.js");

// our custom error of express
const ExpressError = require("./utils/ExpressError.js");
const { send } = require("process");


// for our database schema validation 
const { listingSchema } = require("./schema.js");


// for Review route
const Review = require("./models/review.js");

// validation for reviews 
const { reviewSchema } = require("./schema.js");

// basic api route
/* app.get("/", (req, res) => {
   res.send("Implementation");
}) */

// Database setup url 
/* const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust"; */



//const dbUrl = process.env.ATLASDB_URL;


// try and catch to  see error 
main().then(() => {
   console.log("Connection to MongoDB");
   
})
   .catch((err) => {
   console.log(err)
   });
async function main() {
   await mongoose.connect(dbUrl);
   // await is used for asynchronous opertion before moving to the next line of code
   // and works with promises  
}



// accessing our listing router -> middleware 
const listingRouter = require("./routes/listing.js");
app.use("/listings",listingRouter);
const reviewRouter = require("./routes/reviews.js");
const user = require("./models/user.js");
// requiring routes -> user.js
const userRouter = require("./routes/user.js");

app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);



// demo user for auth(e+o)
/* app.get("/demouser",async(req,res)=>
{
   let fakeuser = new User
   (
      {
          email : "student@gmail.com",
          username :"Ana Saudi"

      }
   )
   let rst = await User.register(fakeuser , "Salaam");
   res.send(rst);
  
}); */






/* app.get("/testlisting", async (req,res) =>
{
let sampleListing = new Listing({
  title : "My New Villa",
  description : "Building website  ",
  price : 2400,
  location : "Kuwait",
  country : "Saudi Arabia",
});
await sampleListing.save();
console.log("Sample was saved");
res.send("Successful testing");
}); */

// to send standard error display page on all routes
app.all("*", (req, res, next) => {
   next(new ExpressError(404, "page not found"));
});



// to handel asynchronous error
// error handling 
app.use((err, req, res, next) => {
   let { statusCode = 500, message = "Something went wrong!!" } = err;
   res.status(statusCode).render("error.ejs", { message });
   /* res.send("Something went wrong"); */
});





app.listen(8080, () => {
   console.log("Server is listening to port 8080")
})
