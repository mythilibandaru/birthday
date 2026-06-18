// PIN

function unlock(){

    let pin = document.getElementById("pin").value;

    console.log(pin);

    if(pin.trim() === "0819"){

        document.getElementById("lockScreen").style.display="none";
        document.getElementById("mainContent").style.display="block";

    }
    else{
        alert("Wrong PIN");
    }
}

// TYPEWRITER

let text="Happy Birthday ❤️";

let i=0;

function typeWriter(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(typeWriter,100);

}

}

typeWriter();





// SLIDER

let photos=[
"images/1.jpg",
"images/2.jpg",
"images/3.jpg",
"images/4.jpg",
"images/5.jpg"
];

let current=0;

setInterval(()=>{

current++;

if(current>=photos.length){
current=0;
}

document.getElementById("slideImage").src=
photos[current];

},3000);


// HEARTS

setInterval(()=>{

let heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=
Math.random()*100+"vw";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},6000);

},300);


// CONFETTI

function confetti(){

for(let i=0;i<100;i++){

let conf=document.createElement("div");

conf.innerHTML="🎉";

conf.style.position="fixed";

conf.style.left=Math.random()*100+"vw";

conf.style.top="-20px";

conf.style.fontSize="25px";

document.body.appendChild(conf);

let fall=setInterval(()=>{

conf.style.top=
parseInt(conf.style.top)+5+"px";

},20);

setTimeout(()=>{

clearInterval(fall);

conf.remove();

},4000);

}

}


// SURPRISE

function startSurprise(){

document.getElementById("giftBox")
.style.display="block";

confetti();

window.scrollTo({

top:document.body.scrollHeight,

behavior:"smooth"

});

}function cutCake(){

    let knife =
    document.getElementById("knife");

    knife.style.top="90px";

    let flame =
    document.querySelector(".flame");

    if(flame){
        flame.style.display="none";
    }

    setTimeout(()=>{

        fireworks();

        document.getElementById("cakeMessage")
        .style.display="block";

    },1500);

}

function fireworks(){

    for(let i=0;i<12;i++){

        setTimeout(()=>{

            createFirework();

        },i*300);

    }

}
function partyPopper(){

    for(let i=0;i<200;i++){

        let piece = document.createElement("div");

        piece.classList.add("party-piece");

        piece.style.background =
        `hsl(${Math.random()*360},100%,60%)`;

        piece.style.left = "50%";
        piece.style.top = "50%";

        document.body.appendChild(piece);

        let angle = Math.random() * Math.PI * 2;
        let velocity = 5 + Math.random() * 10;

        let x = 0;
        let y = 0;

        let gravity = 0.15;

        let vx = Math.cos(angle) * velocity;
        let vy = Math.sin(angle) * velocity;

        let interval = setInterval(() => {

            x += vx;
            y += vy;

            vy += gravity;

            piece.style.transform =
            `translate(${x}px,${y}px)`;

        },16);

        setTimeout(() => {

            clearInterval(interval);
            piece.remove();

        },2500);
    }
}
function fireworks(){

    for(let burst=0; burst<8; burst++){

        setTimeout(()=>{

            let centerX =
            Math.random() * window.innerWidth;

            let centerY =
            Math.random() * (window.innerHeight/2);

            for(let i=0;i<50;i++){

                let particle =
                document.createElement("div");

                particle.className =
                "firework-particle";

                particle.style.background =
                `hsl(${Math.random()*360},100%,60%)`;

                particle.style.left =
                centerX + "px";

                particle.style.top =
                centerY + "px";

                document.body.appendChild(
                particle
                );

                let angle =
                (Math.PI*2*i)/50;

                let speed =
                100 + Math.random()*80;

                let x =
                Math.cos(angle)*speed;

                let y =
                Math.sin(angle)*speed;

                particle.animate([
                    {
                        transform:
                        "translate(0,0)",
                        opacity:1
                    },
                    {
                        transform:
                        `translate(${x}px,${y}px)`,
                        opacity:0
                    }
                ],{
                    duration:1500,
                    easing:"ease-out"
                });

                setTimeout(()=>{
                    particle.remove();
                },1500);

            }

        },burst*400);

    }
}
function createUnlockSparkles(){

    for(let i=0;i<100;i++){

        let sparkle = document.createElement("div");

        sparkle.classList.add("spark");

        sparkle.style.left =
        Math.random()*window.innerWidth+"px";

        sparkle.style.top =
        Math.random()*window.innerHeight+"px";

        sparkle.style.setProperty("--x","0px");
        sparkle.style.setProperty("--y","0px");

        sparkle.style.background = "white";

        document.body.appendChild(sparkle);

        setTimeout(()=>{
            sparkle.remove();
        },1000);

    }
}