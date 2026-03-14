let UserScore =0;
let compScore =0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#message");
const userScorepara=document.querySelector("#user-score");
const ComprScorepara=document.querySelector("#computer-score");


//generates the computer choice
const genCompChoice= ()=>{
const option =["rock","paper","scissor"];
const randIndex =Math.floor(Math.random()*3);
return option[randIndex];
}
//checks the draw condition
 const drawgame = (userchoice,computchoice)=>{
    console.log("Game was drawn");
    msg.innerText=`Game Draw.${computchoice}=${userchoice}`
    msg.style.backgroundColor="#F8843F";

 }


//actuall playing of the game
const playgame = (userchoice)=>{ //asking the computer to generate the random choice
 let computchoice = genCompChoice();

 if(userchoice===computchoice){
    drawgame(userchoice,computchoice);
 }
 else{
    let userwin = true;
    if(userchoice === "rock"){
        //paper or scissor
        userwin=computchoice==="paper"?false : true;
    }
    else if(userchoice==="paper"){
        //rock or scissor
        userwin=computchoice==="scissor"?false:true;
    }
    else{
        //rock or paper
        userwin=computchoice==="rock"?false:true;
    }
    showWin(userwin,userchoice,computchoice);
 }
}


//check who is winner
const showWin=(userwin,userchoice,computchoice) =>{
    if(userwin){
        UserScore++;
        userScorepara.innerText= UserScore
        console.log("You Win");
        msg.innerText=`You Win! Your ${userchoice} beats ${computchoice}`
        msg.style.backgroundColor="green";

    }else{
        compScore++;
        ComprScorepara.innerText=compScore;
        console.log("You lost");
        msg.innerText=`You lost.${computchoice} beats Your ${userchoice}`
        msg.style.backgroundColor="red";

    }
}


//accessing all the choices
choices.forEach((choice) =>{
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});