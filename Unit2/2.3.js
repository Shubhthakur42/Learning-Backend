//Nan
console.log(Number("123"));
console.log(Number("abcd"));
console.log(Number("0xa"));

let x={};
console.log(x==NaN);// false because NaN is not equal to anything including itself
console.log(isNaN(x));

console.log(isNaN("Sanket"));
console.log(Number.isNaN("Sanket"));
console.log(Number.isNaN(x));

if(typeof(x) === "number" && x!==x){
  console.log(true);
}
console.log(x!==x);