let val = "1000";

(() => {
    let  val = "1000";
    console.log(val)
})();

let result = (()=>{
    let val = "Laurence";
    return val;
})();
console.log(result);
console.log(val);

(function (val){
    console.log(`My name is ${val}`)
})("Pammo");