const express = require('express');
const homeControllers = require('./Controllers/homeControllers');
const check = require('./homeMiddleware/homeMiddleware');
const app = express();

app.use("/home",check,homeControllers)

app.listen(5000,()=>{
    console.log('server running');
});