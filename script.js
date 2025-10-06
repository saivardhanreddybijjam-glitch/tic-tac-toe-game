let boxes=document.querySelectorAll(".box");
let newbtn=document.querySelector("#newbtn")
let resetbtn=document.querySelector("#resetbtn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn=true;
let count=0;
let winpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
const resetgame=()=>{
    turn=true;
    count=0;
    enableboxes();
    msgcontainer.classList.add("hide");
};
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
     if(turn){
        box.innerText="O";
        turn=false;
        count++;
     }else{
         box.innerText="X";
         turn=true;
         count++;
     }
     box.disabled=true;
     let iswinner=checkwinner();
     if(count==9&&!iswinner){
        gamedraw();
     }
    });
  });
  
  const gamedraw=()=>{
    msg.innerText='Game was Draw';
    msgcontainer.classList.remove("hide");
    disableboxes();
  };
  const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
  };
  const enableboxes=()=>{
   for(let box of boxes){
    box.disable=false;
    box.innerText="";
   }
  };
 
   const showwinner=(winner)=>{
    msg.innerText='congratulations winner is ${winner}';
    msgcontainer.classList.remove("hide");
    disableboxes();
   }

  const checkwinner=()=>{
    for(let pattern of winpatterns){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;
    
    if(posval1!==""&&posval2!==""&&posval3!==""){
    if(posval1===posval2&&posval2===posval3){
        showwinner(posval1);
        return true;
    }
   }
   } 
  };
  newbtn.addEventListener("click",resetgame);
  resetbtn.addEventListener("click",resetgame);