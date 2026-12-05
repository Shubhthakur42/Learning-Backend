function fun() {        // fun → global scope
    var x = 10;         // x → fun scope

    function gun() {    // gun → inside fun
        var y = 20;     // y → gun scope
        console.log(x);
        console.log(y);
    }
    gun();
    console.log(x);// it dont get error because x is defined in fun scope and fun is the parent scope of gun, so fun can access x but not y because y is defined in gun scope and fun is the parent scope of gun, so fun cannot access y.
    console.log(y);    // error here, because y is not defined in fun scope, it is local to gun only.
}
fun();
// gun();              // ❌ error here, because gun is not defined in global scope
/*️⃣ Sloppy Mode (Default Mode)
Sloppy mode is the default mode in JavaScript.
If "use strict" is NOT written, JS runs in sloppy mode.
It is more relaxed.
Allows some unsafe practices.
May silently ignore certain mistakes.

Strict mode is enabled by writing:
"use strict";
Enforces stricter rules.
Prevents common coding mistakes.
Safer and recommended.
Does NOT allow auto global variables.
AutoGlobal variables are variables that are created without var, let, or const. They become global variables automatically in Sloppy mode but give reference error in strict mode.
*/