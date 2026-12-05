var teacher = "Sanket";     // teacher → global → Sanket

function ask(question) {    // ask → global, question → ask
    console.log(teacher, question);   // Sanket why
}

function fun() {            // fun → global
    var teacher = "Pulkit"; // teacher → fun → Pulkit
    ask("why?");
}

fun();
// Output is: Sanket why
// Lexical Scoping: Variable resolution based on where the function is defined.
// Dynamic Scoping: Variable resolution based on where the function is called.
// Javascript uses Lexical Scoping, which means that the scope of a variable is determined by its position in the source code.