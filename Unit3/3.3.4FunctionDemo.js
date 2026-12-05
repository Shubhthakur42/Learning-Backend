const f=function fun(){
  console.log("How much fun??");
  // fun(); here this is a recursive call, it will call itself again and again until the stack overflows. its not recommended to call fun() inside itself without a base case to stop the recursion.
}
f();
// can i call fun() here??                  NO, because fun is not defined in global scope, it is only defined/accessible inside the function expression f. It is not accessible outside of it. So, calling fun() will result in a ReferenceError.