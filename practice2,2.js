let words = ["Super","Bad","Funny","Awesome"];

function askName(){
    const ques = prompt("what is your name");
    const NameWords = Math.floor(Math.random() * words.length)
    console.log(words[NameWords] + " " + ques)
}

askName()