// Abstract equality comparison according to documentation
// Same Types: If(Type(x) = Type(y)), it returns the result of the x === y Strict Equality comparison
//null and undefined: If x is null and y is undefined [or vice versa], it returns true.
console.log(null==undefined);
// if typeof(x) is num and y is string then it converts y to num then does == comparison
console.log(12=="12");
console.log("12"-12); //same as above
// if type of(x) is boolean then whatever in y it converts x-> Tonumber and then do comparison
console.log(false=="0");
/*
 x-> boolean ->ToNumber false->0
 x=0, y="0" since one operator is string then y->0
 so 0==0 gives true
*/
let obj={x:10, valueOf(){return 100;}}
// if typeof(x) is string , num, or symbol and typeof(y) is obj then y->ToPrimitive(y) then does comparison
console.log(99==obj);
console.log(100==obj);