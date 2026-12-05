let obj={
  toString(){
    // bydefault gives [object Object] and its type of is String
  },
  valueOf(){
    // return the object itself and its type of is Object
  }
  // but we can override it to return any value we want and its type of is also depends on what we return
};
console.log(obj.toString());
console.log(obj.valueOf());
// Think the following output
console.log(100-obj);// Nan
let obj1={x:10,y:20};
console.log(100-obj1);// Nan 
let obj2={x:8,valueOf(){return 99}};
console.log(100-obj2);// 1 
let obj3={x:8,toString(){return "88"}};
console.log(100-obj3);// 12
let obj4={x:8,toString(){return {}}};
console.log(100-obj4);// This gives TypeError bcs returning object