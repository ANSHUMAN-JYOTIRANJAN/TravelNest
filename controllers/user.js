const User = require("../models/user.js");
module.exports.rendersignupform = (req,res) => {
    res.render("users/signup");
}
module.exports.Createsignup = async(req,res,next) => {
    try{
    let{username,email,password} = req.body;
    const newUser = new User({email,username});
    const registerUser = await User.register(newUser,password);
    console.log(registerUser);
    req.login(registerUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to wonderLust");
        res.redirect("/listings");
    });
  
    }catch(err){
       req.flash("error",err.message) ;
       res.redirect("/signup");
    }
};
module.exports.renderloginform = (req,res) => {
    res.render("users/login.ejs");
}
module.exports.login =async(req,res)=> {
    req.flash("success","Welcome back  to WanderLust! ");
    const redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};
module.exports.logout = (req,res,next) => {
    req.logOut((err) => {
        if(err) {
          return next(err);  
        }
        req.flash("success","you are logged out!");
        res.redirect("/listings");
    })
};