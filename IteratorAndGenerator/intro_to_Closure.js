function process(){
  let i=0;
  function innerProcess(){
    i+=1;
    return i;
  }
  return innerProcess;// We are not calling the function we are just returning it
}
let res=process();//This returns a function innerProcess
// now process function ends still i is not destroyed now res stores function innerprocess so res()
console.log(res);
console.log("First time calling res",res());
console.log("Second time calling res",res());
console.log("Third time calling res",res()); 
// "The process() function has finished. Normally its local variables should be destroyed. Then how does i still exist?"
// When process executes and it time to remove from callstack then But before JavaScript destroys the execution context, it checks:
// "Is anyone still referring to these variables?"
// JavaScript does not destroy the variables of a function if some other function is still using them.
// So JavaScript says:
// "I cannot destroy i because innerProcess still needs it."
// Instead, it moves (or more accurately, keeps) the variables in a special hidden memory called the closure.