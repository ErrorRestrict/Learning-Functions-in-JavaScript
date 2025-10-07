function somefuntion(para1,...para2){
    console.log(para1);
    for(let item of para2){
       return item + " "+ item
    }
    
    
}

let r = somefuntion("Hi","there","How are you");
console.log(r)