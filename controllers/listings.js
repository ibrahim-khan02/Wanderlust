const Listing = require("../models/listing");
// for env file and for backend
if(process.env.NODE_ENV !="production")
   {
      require('dotenv').config();

   } 
// for map 
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index= async (req,res)=>{
   const {category,location} = req.query;
   let filter = {};
   if(category)
   {
      filter.category = category;
   }

   // if location is searched 
   if(location) {
      filter.location = {
         $regex : location,
         $options : "i"
      };
   }
  const allListings =  await Listing.find(filter); 
  // for checking the image 
  /*console.log(allListings.map(listing=>({
   title:listing.title,
   image:listing.image
  }))); */


  
  //folder name then file name 
  res.render("listings/index.ejs",{allListings});
 };

 module.exports.renderNewForm = (req,res)=>
{
   console.log(req.user);
   

   // folder name then file name
   res.render("listings/new.ejs");
};

module.exports.showListing = async(req,res)=>{
   let {id} = req.params;
   const listing = await Listing.findById(id).populate({
      path : "reviews",
   populate: {
      path: "author",
   },
}).populate("owner");
   if(!listing)
   {
      req.flash("error","Requested Listing does'nt Exist");
      res.redirect("/listings");
   }
   console.log(listing);

   //folder name then file name
   res.render("listings/show.ejs",{listing})

}

module.exports.createListing = (async(req,res,next)=>{
// taken from map github web
let response = await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 1,
})
  .send()

//console.log(response.body.features[0].geometry);

//res.send("Done map Part!!");
  


   // for image uploading 
   let url = req.file.path;
   let filename = req.file.filename;
   /* console.log(url,"..",filename); */
   const newListing = new Listing (req.body.listing);

  //for the owner name to come on every listing 
  newListing.owner = req.user._id;
  newListing.image ={url,filename};
  //for coordinates 
  newListing.geometry = response.body.features[0].geometry;
  let savedListing = await newListing.save(); 
  console.log(savedListing);

  req.flash("success", "New Listing created ");
  /*  if(!listing)
   {
      req.flash("error","Requested Listing does'nt Exist");
      res.redirect("/listings");
   } */
  res.redirect("/listings");
});

module.exports.editListing= async (req,res)=>{
let {id}=req.params;
const listing = await Listing.findById(id);
if(!listing){
   req.flash("error","listing you requested doesnt exist");
   res.redirect("/listings");
}
//modified url for img
let originalImageUrl = listing.image.url;
originalImageUrl.replace("/upload","/upload/h_300,w_250,c_fill");
//foldername then file name
res.render("listings/edit.ejs",{listing,originalImageUrl});
};

module.exports.updateListing = async(req,res)=>{
let {id}=req.params;

// for new coodenates on map 
const response = await geocodingClient
.forwardGeocode({
   query:req.body.listing.location,
   limit:1,
})
.send();

let listing = await Listing.findById(id);
listing.set(req.body.listing);
//update coordinates
listing.geometry = response.body.features[0].geometry;

/* if(!listing.owner.equals(res.locals.currUser._id))
{
   req.flash("error","You have no Access");
   res.redirect(`/listings/${id}`);
}  */
/* await Listing.findByIdAndUpdate(id ,{...req.body.listing}); */

if(typeof req.file!=="undefined")
{
let url = req.file.path;
let filename = req.file.filename;
listing.image={url,filename};
await listing.save();
}
 /* res.redirect("/listings"); */
  req.flash("success", "Listing Updated/Edited ");
  res.redirect(`/listings/${id}`);
   };

   module.exports.destroyListing = async(req,res)=>{
      const {id} = req.params;

      const deleteListing = await Listing.findByIdAndDelete(id);
      if(!deleteListing)
      {
         throw new ExpressError(404,"Listing not found");
      }
      req.flash("success","listing deleted successfully");
      res.redirect("/listings");
   };