let x=undefined;
console.log(!x);

// ToString()
console.log(""+0);// 0 converted to string "0";
console.log(""+-0);// -0 converted to string "-0";
console.log(""+[1,2,3]);// [1,2,3] converted to string "1,2,3";

let obj={x:10,y:20};
console.log("My obj is"+obj);// obj converted to string "[object Object]"
console.log(`My obj is ${obj}`);// obj converted to string "[object Object]"

console.log(1<2<3);//it gives true ok
console.log(3>2>1);//but gives false why? because 3>2 is true and true is converted to 1 and 1>1 is false. So the output is false. This is cases of Coercion 
