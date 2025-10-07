let op = "-"

function myFunc(num1 , num2,op){
    if (op === "+") {
        return num1 + num2;
    }else if (op === "-"){
        return num1 - num2;
    }else{
        return num1 + num2;
    }

}

let num1 = 67;
let num2 = 80;
let result = myFunc(num1,num2,op)
console.log(result)