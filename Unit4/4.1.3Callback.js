/* 
x-> number
fn -> function which goes in Higher order function as an argument.
And the function which is passes as an argument(fn) is called callback function.
Here exec is a callback function, and fun is a higher order function because it takes a function as an argument.
*/


function fun(x,fn){
  for(let i=0;i<10;i++){
    console.log(i);
  }
  fn();
}
fun(10,function exec(){
  console.log("I am a callback function");
})

// Next Example 

setTimeout(function exex(){
  console.log("Running after sometime")
},4000); // setTimeout is a higher order function, it takes a callback function as an argument and runs it after a specified time.