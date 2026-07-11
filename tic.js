let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#but");
let newgamebtn=document.querySelector("#gamebtn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn0=true;  //playerx, playero
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame =() =>{
    turn0=true;
    enableBoxes();
    msgcontainer.classList.add("hide");
};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
       if(turn0==true){   //player0 ki turn h.
        box.innerText="X";
        turn0=false;
       }
       else{               //playerx ki turn h.
        box.innerText="O";
        turn0=true;
       }
       box.disabled=true;  //once clicked, disable the box  👉 last me
    checkwinner();
    });
});

const disableBoxes = ( )=> {
for(let i=0;i<boxes.length;i++){
    boxes[i].disabled=true;
}
};

const enableBoxes = ( )=> {
for(let i=0;i<boxes.length;i++){
    boxes[i].disabled=false;
    boxes[i].innerText="";
}
};

const showwinner=(winner) => {
msg.innerText= `Congratulations, winner is ${winner}`;
msgcontainer.classList.remove("hide");
disableBoxes();  //when player win the game, then no further enter of turn by p[layer possible]
}


const checkwinner=()=>{
    for(let i=0;i<winPatterns.length;i++){
      let pos1val=boxes[winPatterns[i][0]].innerText;
      let pos2val=boxes[winPatterns[i][1]].innerText;
      let pos3val=boxes[winPatterns[i][2]].innerText;   
    if(pos1val!="" && pos2val!="" && pos3val!=""){
        if(pos1val==pos2val && pos2val==pos3val){
           console.log("winner",pos1val);
           showwinner(pos1val);
        }
    }
}
checkDraw();
};

const checkDraw = () => {
  let isDraw = true;

  for (let box of boxes) {
    if (box.innerText === "") {
      isDraw = false;
    }
  }

  if (isDraw) {
    msg.innerText = "Game was a Draw!";
    msgcontainer.classList.remove("hide");
  }
};


newgamebtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);