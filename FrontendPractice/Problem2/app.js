let addButton=document.getElementById("addBtn");
let container=document.getElementById("students");
addButton.addEventListener("click",function(){
    let name=document.getElementById("nameInput").value;
    let marks=document.getElementById("marksInput").value;
    let card=document.createElement("div");
    card.innerText=name;
    card.className="card";
    let button=document.createElement("button");
    button.innerText="show Marks";
    button.addEventListener("click",function(){
        alert("Marks of "+name+" are "+marks);
    });
    let deleteButton=document.createElement("button");
    deleteButton.innerText="Delete";
    deleteButton.addEventListener("click",function(){
        container.removeChild(card);
    });
    card.appendChild(deleteButton);
    container.appendChild(card);
    card.appendChild(button);
})