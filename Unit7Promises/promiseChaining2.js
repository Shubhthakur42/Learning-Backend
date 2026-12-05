Promise.resolve("foo")
.then(function p1(String){
    return new Promise(function(resolve,reject){
      setTimeout(function(){
        String+="bar";
        resolve(String);
      },1000);
    });
})
.then(function p2(String){
    setTimeout(function(){
        String+="baz";
        console.log(String);
    },1);
    return String;
})
.then(function p3(String){
  console.log(String);
});
/*

See how promise chaining works

{ value:"foo",
 state:"fulfilled",
 onfulfillment:[p1],
 onreject:[]
} 
 { value:foobar,
  state:"fulfilled",
  onfulfillment:[p2],
  onreject:[]
}
{ value:foobar,
 state:"fulfilled",
 onfulfillment:[p3],
 onreject:[]
}
*/