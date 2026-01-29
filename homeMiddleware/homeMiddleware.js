
let jwt = require("jsonwebtoken");
function check(req,res,next){
    let token = req.headers.authorization;
    jwt.verify(token,'asdfghj',function(err,decoded){
        console.log(decoded);
        if(!err){
            next();
        }
    });
    
    // if(pass == 123456){
    //     next();
    // }else{
    //     res.send("tumi k vai");
    // }
    // next();
} 

module.exports = check;