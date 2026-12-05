let students = [
  { Name: "Shubham", marks: 80 },
  { Name: "Aman", marks: 60 },
  { Name: "Soumya", marks: 90 }
];

let container=document.getElementById("student");
let search=document.getElementById("searchStudent");

function displayStudents(list){
    container.innerHTML="";
    list.forEach((student)=>{
        let card=document.createElement("div");
        card.className="card";
        card.innerText=student.Name+" - "+student.marks;
        container.appendChild(card);
    })
}

displayStudents(students);
search.addEventListener("input",(e)=>{
    let value=search.value.toLowerCase();
    let filtered=students.filter((student)=>{
        return student.Name.toLowerCase().includes(value);
    });
    displayStudents(filtered);
})