function fun(a){
  console.log(a);
}
let sum=function sumOfTwoNum(a,b){// Function expression
  console.log(a+b);
}
// Anonymous function expression
let mul=function(a,b){
  console.log(a*b);
};
(function iife(a,b){// IIFE function
  console.log("I am IIFE Function which is envoked immediately"+a+b);
})(3,4);
let y=(a,b)=>{// Arrow function
  console.log("I am an Arrow Function" +a+b);
}
y(3,9);
mul(2,10);
fun("Shubham");
sum(20,80);