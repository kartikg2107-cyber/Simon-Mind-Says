let gameseq=[];
let userseq=[];

let btns=["red","green","blue","yellow"];

let started=false;
let level=0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is started");
        started=true;

        levelup();
    }
});
let h1= document.querySelector("h1");

h1.addEventListener("click",function(){
    if(started==false){
        console.log("Game is started");
        started=true;

        levelup();
    }
});

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
    //random button choose
    let randomIdx= Math.floor(Math.random()*3);
    let rancolor=btns[randomIdx];
    let ranbtn=document.querySelector(`.${rancolor}`);

    gameseq.push(rancolor);
    gameFlash(ranbtn);

}
function gameFlash(btn){
    btn.classList.add("flash");
   setTimeout(function(){
    btn.classList.remove("flash");
   },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
   setTimeout(function(){
    btn.classList.remove("userflash");
   },250);
}

function checkAns(Idx){
   // console.log(`currLevel:`,level);
   
   if(userseq[Idx] === gameseq[Idx]){
      if(userseq.length=== gameseq.length){
        setTimeout(levelup(),1000);
      }
   } else {
    h2.innerHTML=`Game Over ! your score was <b>${level} </b><br> Press any key to Start again.`;
    
    document.body.classList.add("game-over");

setTimeout(() => {
    document.body.classList.remove("game-over");
}, 600);
    //document.querySelector("body").style.backgroundColor="red";
   // setTimeout(function(){
      //  document.querySelector("body").style.backgroundColor="White",150;  
   // },150);
    reset(); 
}
}

function btnpress(){
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userseq.push(userColor);

    checkAns(userseq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}