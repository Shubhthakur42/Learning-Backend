const express=require('express');

const port=3000;

const app=express();// create a express server object


const myLogger=(req,res,next)=>{
  console.log("Logging from middleware 1");
  next(); // calls the next middleware
  //if u not call next then it won't run another middleware
}

const extLogger=(req,res,next)=>{
  console.log("Logging from middleware 2");
  next();
}

app.get('/home', myLogger, extLogger ,(request,response)=>{
  response.json({
    message:"OK get"
  })
});

app.post('/home',(request,response)=>{
  response.json({
    message:"OK"
  })
});

app.listen(port,()=>{
  console.log(`Example app listening on port ${PORT}`);
})