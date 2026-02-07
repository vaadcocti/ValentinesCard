const noBtn = document.getElementById("noBtn");
const messages = [
"Non",
"Tu es sûr(e)? 🥺",
"Vraiment sûr(e)? 💔",
"Allez, dis oui! 🙏",
"S'il te plaît? 🥹",
"Juste un petit oui? 💕",
"Ne me brise pas le cœur! 😢",
"Réfléchis encore! ✨",
"C'est ton dernier mot? 💔"
];

let tries = 0;

/* BUTTON NON QUI FUIT */

function escapeBtn(){
tries++;
noBtn.textContent = messages[Math.min(tries, messages.length-1)];

noBtn.style.position="fixed";

let x = Math.random()*(window.innerWidth-200);
let y = Math.random()*(window.innerHeight-100);

noBtn.style.left = x+"px";
noBtn.style.top = y+"px";
}

noBtn.addEventListener("mouseover",escapeBtn);
noBtn.addEventListener("click",escapeBtn);


/* ACCEPT LOVE */

function acceptLove(){

document.getElementById("mainCard").style.display="none";

const success = document.getElementById("successMessage");
success.classList.remove("hidden");
success.classList.add("show");

launchCelebration();
setTimeout(launchCelebration,1000);
setTimeout(launchCelebration,1500);
}


/* SPARKLES */

setInterval(()=>{
let star=document.createElement("div");
star.className="sparkle-star";
star.style.left=Math.random()*100+"%";
star.style.top=Math.random()*100+"%";

document.getElementById("sparkle-container").appendChild(star);

setTimeout(()=>star.remove(),3000);

},300);


/* FLOATING HEARTS */

const hearts=["💕","💖","💗","💝","💓"];

setInterval(()=>{
let h=document.createElement("div");
h.className="float-heart";
h.innerHTML=hearts[Math.floor(Math.random()*hearts.length)];

h.style.left=Math.random()*100+"%";
h.style.animationDuration=(5+Math.random()*3)+"s";

document.getElementById("heart-container").appendChild(h);

setTimeout(()=>h.remove(),8000);

},500);


/* CONFETTI */

function createConfetti(){

const shapes=["💕","💖","💗","💝","✨","⭐","💫"];
const colors=["#ff69b4","#ff1493","#ffc0cb","#ff6eb4","#ffd700"];

for(let i=0;i<100;i++){

setTimeout(()=>{

let c=document.createElement("div");
c.className="confetti";

if(Math.random()<0.5){

c.style.background=colors[Math.floor(Math.random()*colors.length)];
c.style.width=5+Math.random()*10+"px";
c.style.height=c.style.width;

}else{

c.innerHTML=shapes[Math.floor(Math.random()*shapes.length)];
c.style.fontSize=15+Math.random()*20+"px";

}

c.style.left=Math.random()*100+"%";
c.style.animationDuration=(2+Math.random()*3)+"s";

document.getElementById("confetti-container").appendChild(c);

setTimeout(()=>c.remove(),5000);

},i*30);

}

}


/* HEART EXPLOSION */

function heartExplosion(){

let container=document.getElementById("explosion-container");

let centerX=window.innerWidth/2;
let centerY=window.innerHeight/2;

for(let i=0;i<30;i++){

setTimeout(()=>{

let heart=document.createElement("div");
heart.className="explosion-heart";
heart.innerHTML="💕";

let angle=(i*(360/30))*Math.PI/180;
let distance=200+Math.random()*100;

let x=Math.cos(angle)*distance+"px";
let y=Math.sin(angle)*distance+"px";

heart.style.left=centerX+"px";
heart.style.top=centerY+"px";

heart.style.setProperty("--x",x);
heart.style.setProperty("--y",y);

container.appendChild(heart);

setTimeout(()=>heart.remove(),1500);

},i*20);

}

}


/* CELEBRATION */

function launchCelebration(){
createConfetti();
heartExplosion();
}
