class product{
  #name; //private
  #price;
  description;
  // Only one constructor can be made inside a class there is no such concept of constructor overloading
  constructor(name,price,desc){
    this.#name=name;
    this.#price=price;
    this.description=desc;
    // return 10; primitive so not effect
    // return {x:10}; it returns this obj as cons is sth for return obj
    // return this; if u dont return anything
  }
  set name(n){
    if(typeof(n)!='string'){
      console.log("Invalid name is passed");
      return;
    }
    this.#name=n;
  }
  set Price(p){
    if(p<0) return;
    this.price=p;
  } 
  get name(){
    return this.#name;
  }
  Display(){
    console.log(this.#name, this.#price,this.description);
  }
}
const p=new product("Bag",1000,"a cool bag");
console.log(p);