// Higher order function-> A function which takes another function as an argument or returns a function is called higher order function.

function f(x,fn){

  //x->number
  //fn->function
  console.log(x);
  console.log(fn);
  fn();
}
f(10,function exec(){
  console.log("I am a callback function");
})