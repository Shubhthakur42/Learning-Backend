var teacher = "Sanket";   // Global variable

function fun() {          // fun is in global scope

    console.log(teacher); 
    // No error.
    // Because of hoisting, the local 'teacher' (declared below with var)
    // is hoisted and initialized with undefined.

    // console.log(content);
    // This would throw an error (ReferenceError)
    // Because 'let' variables are in Temporal Dead Zone (TDZ)
    // TDZ is the time between entering the scope and the variable declaration where the variable cannot be accessed.

    var teacher = "Pulkit";   // Function-scoped variable (hoisted)
    let content = "JS";       // Block-scoped variable

    if (content === "JS") {
        let hours = "120+";   // Block-scoped (only inside this if block)
        console.log(content, hours);  
        // JS 120+
    }

    console.log(teacher, content);  
    // Pulkit JS
}

fun();

console.log(teacher);  
// Sanket (global teacher)

// console.log(content);
// Error: content is not defined (block scoped inside fun)
