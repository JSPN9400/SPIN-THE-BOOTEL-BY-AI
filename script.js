let players=[];
let angle=0;

function addPlayer(){
 let name=document.getElementById("name").value.trim();
 if(name){
   players.push(name);
   document.getElementById("name").value="";
   renderPlayers();
 }
}

function renderPlayers(){
 let area=document.getElementById("gameArea");
 area.querySelectorAll(".player").forEach(p=>p.remove());

 let radius=130;
 let center=160;
 let step=(2*Math.PI)/players.length;

 players.forEach((name,i)=>{
   let div=document.createElement("div");
   div.className="player";
   div.innerText=name;

   let a=i*step;
   let x=center + radius*Math.cos(a) - 30;
   let y=center + radius*Math.sin(a) - 12;

   div.style.left=x+"px";
   div.style.top=y+"px";
   area.appendChild(div);
 });
}

function changeMode(){
 let mode=document.getElementById("mode").value;
 document.getElementById("chat").style.display =
   (mode==="online") ? "block" : "none";
}

function spin(){
 if(players.length < 2){
   alert("Add minimum 2 players!");
   return;
 }

 let bottle=document.getElementById("bottle");

 let spinAngle = Math.floor(Math.random()*2000) + 720;
 angle += spinAngle;

 bottle.style.transform =
   `translate(-50%,-50%) rotate(${angle}deg)`;

 // normalize angle
 let finalAngle = angle % 360;
 let slice = 360 / players.length;

 // bottle cap direction
 let pointerAngle = (360 - finalAngle + 90) % 360;
 let selectedIndex = Math.floor(pointerAngle / slice);

 highlightPlayer(selectedIndex);

 let mode=document.getElementById("mode").value;

 setTimeout(()=>{
   if(mode==="offline"){
     document.getElementById("result").innerHTML =
       `🎯 ${players[selectedIndex]} की बारी! Truth या Dare चुनो 😈`;
   } else {
     document.getElementById("result").innerHTML =
       `🎯 ${players[selectedIndex]} Selected! Ask in Chat 💬`;
   }
 },2000);
}

function highlightPlayer(index){
 document.querySelectorAll(".player").forEach((p,i)=>{
   p.classList.toggle("active", i===index);
 });
}

function sendMsg(){
 let msg=document.getElementById("msg").value.trim();
 if(msg){
   let box=document.getElementById("chatBox");
   box.innerHTML += `<div class="msg">🗣️ ${msg}</div>`;
   box.scrollTop = box.scrollHeight;
   document.getElementById("msg").value="";
 }
}
