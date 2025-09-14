
let state = true ; 

function explosion () {


    console.log("The button was clicked");
    console.log("The state is "+ state);
    let myElement = document.getElementById("beauty");

    if (state === true) {
        myElement.innerText="You can become a master of computing";
        myElement.style.backgroundColor="blue"; 
        myElement.style.fontSize="20px"; 
        myElement.style.color="white";
        console.log("blue")
        state = false ; 
    }
    else if (state === false) {
        myElement.innerText="You can become a master of computing";
        myElement.style.backgroundColor="purple"; 
        myElement.style.fontSize="20px"; 
        myElement.style.color="white";
        console.log("purple")
        state = true; 
    }

}

//I can start to design infinite functions and games in a finite state machine space, each computer being its own entity
//And have its own rulesets. All logical rulesets can be encased in a frozen time capsule and containerized 