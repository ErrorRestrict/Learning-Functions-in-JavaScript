let Myarr = [];

for(let i=0;i<=10;i++){
    let x = i * 5;
    let y = i * i;
    let res = addNum(x,y,"+")
    Myarr.push(res)
}

console.log(Myarr)

function addNum(p ,q, op){
    if(op =="-"){
        return p - q
    }else{
        return p + q
    }
}