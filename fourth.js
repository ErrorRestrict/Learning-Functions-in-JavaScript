// const arr = ["squirrel","alapca","buddy"];

// arr.forEach(e => console.log(e))

// Spread Operator

// let  spread = ["so","Much","fun"];
// let message = ["Python","is" ,...spread,"and","very","powerful"];

// console.log(message)

// function addTwoNumbers(x,y){
//     console.log(x+y);
// }

// let arr = [5,9];
// addTwoNumbers(...arr)

function addfourNumbers(x,y,z,a){
    return x+y+z+a;
}

let arr=[2,2];
let arr1=[2,2];
console.log(addfourNumbers(...arr,...arr1))