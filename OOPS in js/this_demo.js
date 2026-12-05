// const test = {
//   prop: 42,
//   func() {
//     return this.prop;
//   },
// };

// console.log(test.func());
// // Expected output: 42

// 2..
const obj4 = {
  name: "obj4",
  getThis() {
    return this;
  },
};
// obj4
// │
// ├── name : "obj4"
// └── getThis ─────┐
//                  │
//                  ▼
//            function() {
//               return this;   Both objects point to the same function.
//            }
//                  ▲
//                  │
// obj5             │
// │                │
// ├── name : "obj5"
// └── getThis ─────┘


const obj5 = { name: "obj5" };

obj5.getThis = obj4.getThis;
console.log(obj5.getThis()); // { name: 'obj5', getThis: [Function: getThis] } 
// why not obj4 bcs The function doesn't remember which object originally owned it. It only checks who is calling it.