function f(){
  return 1;
}
function g(){
  return 2;
}
var i=10; // we are declaring a variable i and assigning it the value 10. This variable will be used as an argument when invoking the IIFE (Immediately Invoked Function Expression) that we will define next.
var res=(function evaluate(i){
  if(i%2==0) return f();
  else return g();
})(i); // here we are defining a function evaluate and immediately invoking it with an argument i. The function checks if i is even or odd and returns the result of either f() or g() accordingly. The result is stored in the variable res.
console.log(res);