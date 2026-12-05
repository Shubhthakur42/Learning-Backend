/*
========================================
JAVASCRIPT PARSING + EXECUTION + SCOPE
========================================

JavaScript runs in TWO PHASES:

1) PARSING PHASE (Memory Creation Phase)
2) EXECUTION PHASE (Code runs line by line)

----------------------------------------
CODE EXAMPLE
----------------------------------------
*/

// Global Scope
var teacher = "Sanket";

function fun() {
    // Local Scope of fun()
    var teacher = "Pulkit";   // This shadows global teacher
    content = "JS"; // This store is Autoglobal variable (not recommended)
    console.log(teacher);     // Output: Pulkit
}

function gun() {
    // Local Scope of gun()
    var student = "Sarthak";
    console.log(student);     // Output: Sarthak
}

// Function Calls
// console.log(content); // ERROR: content is not defined
fun();
gun();

console.log(teacher);         // Output: Sanket
console.log(content);         


/*
========================================
DETAILED EXPLANATION
========================================

-----------------------------
1) PARSING PHASE
-----------------------------

Before execution, JS scans the code and allocates memory.

Memory created like this:

teacher = undefined
fun = function stored completely
gun = function stored completely

Only memory is allocated. No execution happens here.

-----------------------------
2) EXECUTION PHASE
-----------------------------

Now code runs line by line.

Step 1:
var teacher = "Sanket";
teacher becomes "Sanket"

Step 2:
fun();

New Execution Context is created for fun()

Inside fun():
    var teacher = "Pulkit"
    var content = "JS"
    console.log(teacher)

Local teacher shadows global teacher.

Output:
Pulkit

After function ends:
Local variables (teacher, content) are destroyed.

Step 3:
gun();

Inside gun():
    var student = "Sarthak"
    console.log(student)

Output:
Sarthak

After function ends:
student is destroyed.

Step 4:
console.log(teacher)

Global teacher still exists.

Output:
Sanket

Step 5:
console.log(content)

ERROR:
ReferenceError: content is not defined

Because content was local to fun().

----------------------------------------
FINAL OUTPUT:
----------------------------------------

Pulkit
Sarthak
Sanket
ReferenceError

========================================
IMPORTANT CONCEPTS (SHORT NOTES)
========================================

1) Global Scope
   Variables declared outside functions.
   Accessible everywhere.

2) Local Scope
   Variables declared inside function.
   Accessible only inside that function.

3) Shadowing
   When a local variable has same name as global variable.
   Local variable gets priority.

4) Execution Context
   Every function call creates:
   - Its own memory
   - Executes code
   - Gets destroyed after completion

5) Two Phases Rule (Very Important)
   JS always runs:
   -> Parsing Phase
   -> Execution Phase

========================================
FOR FAST FULL STACK PREPARATION
========================================

You only need to master:

✔ Scope
✔ Hoisting
✔ Execution Context
✔ Closures
✔ this keyword
✔ Promises & Async/Await
✔ ES6 (let, const, arrow functions)

Do NOT waste time writing long notes.
Understand logic. Practice small examples.

========================================
END
========================================
*/
