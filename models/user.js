//basic packages 
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default || require("passport-local-mongoose");
const userSchema = new Schema({
    email : {
        type : String,
        required : true
    },
});
//console.log("saved");
userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User" , userSchema);