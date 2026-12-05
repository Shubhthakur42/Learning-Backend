let arr = [];

let container = document.getElementById("students");
let addBtn = document.getElementById("addbtn");
let search = document.getElementById("search");

function displayStudents(list){

    container.innerHTML = "";

    list.forEach(function(student){

      let card = document.createElement("div");
      card.className = "card";
      card.innerText = student.name + " - " + student.marks;

      // Show Marks
      let showBtn = document.createElement("button");
      showBtn.innerText = "Show Marks";

      showBtn.addEventListener("click", function(){
        alert("Marks: " + student.marks);
      });

      // Delete
      let deleteBtn = document.createElement("button");
      deleteBtn.innerText = "Delete";

      deleteBtn.addEventListener("click", function(){
        arr = arr.filter(s => s !== student);
        displayStudents(arr);
      });

      // 🔥 Update Button
      let updateBtn = document.createElement("button");
      updateBtn.innerText = "Update";

      updateBtn.addEventListener("click", function(){

        let newName = prompt("Enter new name:", student.name);
        let newMarks = prompt("Enter new marks:", student.marks);

        // update object
        student.name = newName;
        student.marks = newMarks;

        displayStudents(arr);
      });

      card.appendChild(showBtn);
      card.appendChild(deleteBtn);
      card.appendChild(updateBtn);

      container.appendChild(card);
    });
}

// Add Student
addBtn.addEventListener("click", function(){

    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    arr.push({ name: name, marks: marks });

    displayStudents(arr);
});

// Search
search.addEventListener("input", function(){

  let value = search.value.toLowerCase();

  let filtered = arr.filter(function(student){
    return student.name.toLowerCase().includes(value);
  });

  displayStudents(filtered);
});