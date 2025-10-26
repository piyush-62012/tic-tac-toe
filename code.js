let btn=document.querySelectorAll(".btn");
let para=document.querySelector(".para");
let heading=document.querySelector(".heading");
let reset=document.querySelector(".reset-btn");
//apply x o working on button
let mode=true;
let count=0;
let winarr=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
btn.forEach((btne)=>{
    btne.addEventListener("click",()=>{
        if(mode)//simple mode -->true
        {
            btne.innerText="O";
            mode=false;
        }
        else{
            btne.innerText="X";
            mode=true;
        }
        btne.disabled=true; //use to disable the clicked button
        count++;
        
        check();
        if(count==9){
        heading.style.display="flex";
        heading.style.justifyContent="center";
        para.innerText="Draw";
        }
    })
})
//all button disable
function disable() {
    for(btned of btn){
        btned.disabled=true;
    }
}

function winner(win) {
    heading.style.display="flex";
    heading.style.justifyContent="center";
    heading.style.alignContent="center";
    para.innerText=`Winner is ${win}`;
}
//winner choose
function check() {
    for(let k of winarr){
        let a=btn[k[0]].innerText;
        let b=btn[k[1]].innerText;
        let c=btn[k[2]].innerText;
        if(a!="" && b!="" && c!=""){
            if(a==b && b==c){
                disable();
                winner(a);
                //how i stop here
            }
        }
    }
}
reset.addEventListener("click",()=>{
    for(let k of btn){
        k.disabled=false;
        k.innerText="";
    }
    heading.style.display="none";
    para.innerText="";
    count=0;

})


