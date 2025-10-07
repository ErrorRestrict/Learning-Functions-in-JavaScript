// let globalvar = "Accesibal everywhere";
// console.log("Outside Function ",globalvar);

// function myfunc(v){
//     console.log("Aceesing  gloabal var inside a function",globalvar);
//     console.log(v)
// }

// myfunc("Some parameter");
// console.log("Still Avialable",globalvar)

// let x = "Local";

// function myfunc(){
//     x = "Global";
//     console.log(x);
// }

// myfunc();
// console.log(x)

// let y = "Global";

// function myfunc(x){
//     console.log(y);
// }

// myfunc("My name is pramod");

// function myfunc(){
//     x = "Guess my scope";
//     console.log("Inside the function",x);
// }

// myfunc();
// console.log("Outside the function",x)


(function (){
    console.log("IIFE");
})();

(() => {
    console.log("Arrow function using IIFE");
})();