let students = [
  { Name: "Shubham", marks: 80 },
  { Name: "Aman", marks: 60 },
  { Name: "Soumya", marks: 90 }
];

let container = document.getElementById("student");
let search = document.getElementById("searchInput");

// function to display students
function displayStudents(list) {
  container.innerHTML = "";
// container.innerHTML = "" 👉 clears (removes) all existing content inside the container before adding new elements.
  list.forEach(function (student) {
    let card = document.createElement("div");
    card.className = "card";
    card.innerText = student.Name + " - " + student.marks;

    container.appendChild(card);
  });
}

// show all students initially
displayStudents(students);

// search functionality
search.addEventListener("input", function () {
  let value = search.value.toLowerCase();

  let filtered = students.filter(function (student) {
    return student.Name.toLowerCase().includes(value);
  });

  displayStudents(filtered);
});