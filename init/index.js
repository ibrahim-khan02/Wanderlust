const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require("../models/listing.js");
// Database setup url 
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


// try and catch to  see error 
main().then(() => {
    console.log("Connection to MongoDB");
})
    .catch((err) => {
        console.log(err)

    });
async function main() {
    await mongoose.connect(MONGO_URL);
    // await is used for asynchronous opertion before moving to the next line of code
    // and works with promises  
}

 //inserting data and deleting data 
const initDB = async () => {
    // creating a func and first deleting the data then insert
    /* await Listing.deleteMany({});
    console.log("data deleted"); */
    const dataWithOwner = initData.data.map((obj)=>({
        ...obj,
    owner:'6a68b345d9bb928b87e695cb',
    geometry: {
      type: "Point",
      coordinates:[72.8774, 19.07], // Fallback coordinates [lng, lat]
    }
}));

    
     await Listing.insertMany(dataWithOwner);  
    console.log("Data was initialized");
    console.log("data re loaded"); 
}

initDB();
