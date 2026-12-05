function process(){
  let i=0;
  console.log("This is outer function");
  function innerProcess1(){
    console.log("This is inner function 1");
    i+=1;
    return i;
  }
  function innerProcess2(){
    console.log("This is inner function 2");
    i+=1;
    return i;
  }
  return {innerProcess1,innerProcess2,i};
}

let y=process();
console.log(y);
console.log("First time calling innerProcess1",y.innerProcess1());
console.log("Second time calling innerProcess1",y.innerProcess1());
console.log("First time calling innerProcess2",y.innerProcess2());
console.log("Second time calling innerProcess2",y.innerProcess2());