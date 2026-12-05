function* fetchNextElement(){
  console.log("I am inside the generator function");
  yield 1;
  console.log("This runs after yield 1 and run till it encounters yield 2");
  yield 8;
  console.log("Somewhere in middle");
  yield 3;
  console.log("End");
  yield 4;
}

const iter=fetchNextElement();
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());
console.log(iter.next());