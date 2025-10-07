function muFunc(x){
    console.log(x);
    if(x===0){
        return 1 ;
    }else{
        return x * muFunc(--x);
    }
}

let y = muFunc(3);
console.log(y)