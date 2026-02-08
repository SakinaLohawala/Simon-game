let gameSeq = [];
let userSeq = [];

let started = false;
let level = 0;

let btns = ["yellow","red","purple","green"];

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function(){
      if(started == false ){
        console.log("game is started")
        started = true;

        levelUP();
      }
});


function btnFlash (btn) {
     btn.classList.add("flash");
     setTimeout(function(){
        btn.classList.remove("flash");
     }, 250);
}



function levelUP(){
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
 
    let random = Math.floor(Math.random() * 3);
    let ranColor = btns[random];
    let ranBtn = document.querySelector(`.${ranColor}`);
    console.log(ranBtn);
    gameSeq.push(ranColor);
    console.log(gameSeq);
    btnFlash(ranBtn);
}


function checkBtn (idx) {
   
   if(userSeq[idx] === gameSeq[idx]){
    if (userSeq.length == gameSeq.length){
      setTimeout(levelUP, 500);
    }

   } else {
    h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br> Press any key to start`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function (){
      document.querySelector("body").style.backgroundColor = "white";
    }, 150);
    reset();
   }
}


function btnPress (){
   let btn = this;
   btnFlash(btn);

   userColor = btn.getAttribute("id");
   userSeq.push(userColor);
   checkBtn(userSeq.length-1);

}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
  btn.addEventListener("click", btnPress);
}


function reset(){
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}