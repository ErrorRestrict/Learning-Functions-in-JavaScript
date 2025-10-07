  // Variables scope in functions 

  // Local Variables 
  // function Test(x){
  //   console.log("Available  here", x);
  // }

  // Test("Hi")
  // console.log("Not Avalialbe here",x)


  // function test(){
  //   let y = "I ll return";
  //   console.log("Available here", y);
  //   return y;
  // }

  // let z = test();
  // console.log("Outside the function ",z);
  // console.log("Not available here",y);

  // let versus var variables 

  function check(){
    if (true){
      var x = "Local";
    }
    console.log(x);
  }

  check();
