//basic packages 
const mongoose = require("mongoose");
const Schema = mongoose.Schema;



// making schema model
const listingSchema = new Schema({
     title: {
        type: String,
        required:true

    },
    description: String,
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url: {
            type: String,
            /* default: "https://upload.wikimedia.org/wikipedia/commons/0/04/Lights_of_Rockefeller_Center_during_sunset.jpg", 
            filename: String,*/

        },
    },
    price: Number,
    location: String,
    country: String,
    reviews : [
        {
            type : Schema.Types.ObjectId,
            ref : "Review",
        },
    ],
    owner : {
        type:Schema.Types.ObjectId,
        ref:"User",
    },
    geometry:
    {
        type: {
      type: String, 
      enum: ['Point'], 
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  category:{
    type:String,
    enum:["trending","rooms","iconiccities","mountains","castels","artic","camping","farms"]
  }


  
});






// post middlewares for handling deletions
const Review = require("./review.js");

listingSchema.post("findOneAndDelete",async(listing) => {
    if (listing)
    {
        await Review.deleteMany({_id : {$in : listing.reviews}})

    }

});

    


// making variable so that monngose schema is stored 
const Listing = mongoose.model("Listing", listingSchema);
// for allowing listing varibel to be used in app.js
module.exports = Listing;




