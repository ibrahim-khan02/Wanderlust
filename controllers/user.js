const User = require("../models/user");

module.exports.rendersignup = (req,res)=>
{
    //res.send("User sign up");
    res.render("users/signup.ejs")
}
module.exports.signup = async(req,res)=>
{
    let {username , email , password} = req.body;
    /* console.log("passowrd" , password); */
    const newuser = new  User({email,username});
   const  registeredUser = await  User.register(newuser , password);
   //for automatic user login and logout using passport functions 
   req.login(registeredUser , (err)=>
{
    if(err)
    {
        return next(err);
    }
    req.flash("success","Welcome");
   res.redirect("/listings");
});
   /* console.log(registeredUser); */
   


};

module.exports.renderLogin = (req,res)=>
{
    res.render("users/login.ejs");
};

module.exports.login = async(req,res)=>
{
    req.flash("success","welcome to wanderlust ! You are logged in");
    //res.redirect("/listings");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);

}

module.exports.logout = (req,res)=>
{
    req.logout( (err)=>
    {
        if(err)
        {
            next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listings");

    });
}