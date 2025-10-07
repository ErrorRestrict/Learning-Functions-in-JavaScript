

function Myfunc(countdown){
    console.log(countdown);
    if(countdown < 1){
        return ;
    }else if(countdown>1){
        Myfunc(countdown-1);
    }
    
}

Myfunc(10);