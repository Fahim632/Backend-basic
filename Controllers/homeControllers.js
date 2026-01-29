
let jwt = require("jsonwebtoken");
let homeControllers = (req,res) =>{
    let token = jwt.sign(
        {data:"ami ashteci"},
        'asdfghj',{expiresIn:'1m'});
    console.log(token)
}

module.exports = homeControllers