function* fetchNextElement(){
  console.log("Inside Generator");
  const x=7;
  const y=4;
  yield 12;
  console.log("Entering after yield 1");
  const z=x+ (yield 30);
  // What happen if we dont pass anything inside next();
  console.log("Value of z is ",z); // z=x+undefined so NAN returns
  const a=y+ (yield 15);// 50 passes so a=y+50 returns 54
  console.log("Value of a is",a);
}

console.log("Start");
const iter=fetchNextElement();
console.log("Called Generator");
console.log("first",iter.next());
console.log("second",iter.next());
console.log("third",iter.next());// Bydefault when we pass nothing undefined goes
console.log("fourth",iter.next(50));