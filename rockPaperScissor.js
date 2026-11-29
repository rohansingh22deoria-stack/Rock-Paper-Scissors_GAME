let userScore=0;
let botScore=0;
let game=document.querySelectorAll(".choices");
let result=document.querySelector("#msg");
let userScorePara=document.querySelector("#user");
let botScorePara=document.querySelector("#bot");
//console.dir(userScorePara);
//console.log(result);
//console.dir(game);
let playGame=(userChoice)=>{
    options=["rock","paper","scissor"];
    let comChoice=Math.floor(Math.random()*3);
    return options[comChoice];    
}
const draw=()=>{
    //console.log("the game was draw");
    result.innerText=`the game is Draw`;
      result.style.backgroundColor="#081b31";
}
const showWinner=(userWinner,userChoice,compChoice)=>{
    if(userWinner){
        //console.log("Congrats you won");
        result.innerText=`You win! Your ${userChoice} beats ${compChoice}`;
        result.style.backgroundColor="green";
        result.style.color="white";
        userScore++;
        userScorePara.innerText=userScore;
    }
else{
//console.log("you lost");
        result.innerText=`You lost. ${compChoice} beats your ${userChoice}`;
        result.style.backgroundColor="red";
        result.style.color="white";
        botScore++;
        botScorePara.innerText=botScore;

}
    //result.addEventListener("click",()=>{
       // result.innerText=`The winner is ${userWinner}`;
   // });
    
};
game.forEach((choice)=>{
    choice.addEventListener("click",()=>{
    const userChoice=choice.getAttribute("id");
    //console.log("choice was clicked",userChoice);
    const compChoice=playGame(userChoice);
    //console.log("user-choice:",userChoice);
    //console.log("compChoice:",compChoice);
    if(userChoice===compChoice){
        draw();
    //result.addEventListener("comp")
    
    }
    else{
        let userWinner=true;
        if(userChoice==="rock"){
        userWinner=compChoice==="paper"?false:true;
        }
        else if(userChoice==="scissor"){
            userWinner=compChoice==="paper"?true:false;
        }
        else{
            userWinner=compChoice==="scissor"?false:true;

        }
        showWinner(userWinner,userChoice,compChoice);
        }
    });

    });


