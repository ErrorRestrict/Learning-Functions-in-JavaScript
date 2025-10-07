function addTwoNumbers(x,y){
    return x +y;
}

let resultArr = [];
for(let i =0;i<10;i++){
    let result = addTwoNumbers(i,i+3);
    resultArr.push(result);
}

console.log(resultArr);