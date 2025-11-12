const button = document.getElementById("funnyBtn")
const message = document.getElementById("message")
const count = document.getElementById("counter");
let clickedCount = 0;

const funnyMsg=[
    "Ouch! Stop pressing me 😭",
  "Hey! I'm trying to sleep 😴",
  "Why are you touching me again!? 😤",
  "Okay okay, one more time 😅",
  "You're really bored, huh? 😂",
  "Button says: Give me a break 🫠",
  "Alright, now I like you 😘",
  "Haha you can’t stop pressing me 😜",
  "System overloaded! ☠️",
  "Fine… I’ll talk later 😶"
]


const getRandomColor=()=>{
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    return`rgb(${r} , ${g} ,${b})`;
}

 button.addEventListener("click", function(){
    const randomarrindex = Math.floor(Math.random()*funnyMsg.length);
    message.textContent = funnyMsg[randomarrindex];
    clickedCount++;
    count.textContent = `Clicked ${clickedCount} times`;

    document.body.style.backgroundColor = getRandomColor();
 });