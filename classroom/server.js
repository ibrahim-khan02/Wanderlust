const express = require("express");
const app = express();
//package for cookie parser 
const cookieParser = require("cookie-parser");
app.use(cookieParser("secretcode"));
// to use router path
//app.use("/users",users);
const users = require("./routes/user.js");
const posts = require("./routes/post.js");

const path = require("path"); 

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// session pacakge 
const session = require("express-session");
const sessionOptions = {secret:"Sample String",resave:false,saveUninitialized:true
}
app.use(session(sessionOptions));

// package for flash 
const flash = require("connect-flash");
app.use(flash());

app.use("/register",(req,res)=>
{
let {name = "Ibrahim"} = req.query;
//console.log(req.session);
req.session.name = name;
//console.log(req.session.name);
if(name ==="Ibrahim")
{
    req.flash("error" , "user registered successfully!");

}
else{
    req.flash("success" , "user registered successfully!");
}


res.redirect("/hello");
//res.send(name);

});
app.use((req,res,next)=>
{
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg  = req.flash("error");
    next();
})

app.get("/hello" ,(req,res)=>
{
    //res.send(`hello ${req.session.name}`);
    //console.log(req.flash("Success"));
    
    res.render("page.ejs",{name:req.session.name});

});

/* app.get("/test", (req,res) =>
{
    res.send("Test Successfully");
}) */
app.get("/reqcount",(req,res)=>
{
    if(req.session.count)
    {
        req.session.count++;
    }
    else{
        req.session.count = 1;
    }
    res.send(`you have send ${req.session.count}  request`);
});




/* // Creating Cookies
app.get("/getcookies",(req,res)=>
{
    res.cookie("Salaam");
    res.cookie("Saudi Arabia");
    res.send("sending cookies");
});

// cookie parser to access cookie
app.get("/",(req,res) =>
{
    console.dir(req.cookies);
    res.send("Salaam 2 ");
});

// signed cookie
app.get("/getsignedcookie",(req,res)=>
{
    res.cookie("made-in","India" , {signed:true});
    res.send("Send yoi some cookie");

});

// verify signed cookie 
app.get("/verify" ,(req,res)=>
{
    console.log(req.signedcookie);
    res.send("verify");
});

app.get("/",(req,res) =>
{
    res.send("Server is ON");
}); */


app.listen(3000,()=>
{
    console.log("Server is Listening");
});

