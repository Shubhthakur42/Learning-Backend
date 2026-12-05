let students=[
  {
    Name:"Rahul",
    marks:80
  },{
    Name:"Aman",
    marks:60
  },
  {
    Name:"Priya",
    marks:90
  }
]
let container=document.getElementById("student");
students.forEach(function(student){
  let card=document.createElement("div");
  card.className="card";
  card.innerText=student.Name;
  let button=document.createElement("button");
  button.innerText="Show Marks";
  button.addEventListener("click",function(){
    console.log("Marks of "+ student.Name+"is "+student.marks);
    alert("Marks of "+ student.Name+" is "+student.marks);
  })
  container.appendChild(card);
  card.appendChild(button);
  let deleteButton=document.createElement("button");
  deleteButton.innerText="Delete";
  deleteButton.addEventListener("click",function(){
    container.removeChild(card);
  })
  card.appendChild(deleteButton);
})