// function doOuter(n){


// console.log("Outer function");
// doInner(n)
// function doInner(x){
//     console.log(x + 7);
//     console.log("I can acces outer variables",x)
// }

// }

// doOuter(3);

function doOuterFunctionStuff(nr) {
  doInnerFunctionStuff(nr);
  function doInnerFunctionStuff(x) {
     z = 10;
  }
  console.log("Not accessible:", z);
 }
 doOuterFunctionStuff(2);