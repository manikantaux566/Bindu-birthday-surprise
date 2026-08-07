/* ==========================================================
   HAPPY BIRTHDAY BINDU ❤️
   Premium Interactive Birthday Website
   Created For Dinesh
========================================================== */

"use strict";

/* ==========================================================
   SHORTCUTS
========================================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

/* ==========================================================
   ELEMENTS
========================================================== */

const loader = $("#loader");
const progress = $(".progress");
const loadingText = $("#loadingText");

const mainContent = $("#mainContent");

const cursor = $(".cursor");
const cursorGlow = $(".cursor-glow");

const particles = $("#particles");
const heartsContainer = $("#floatingHearts");
const sparkles = $("#sparkles");

const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
const volumeSlider = $("#volumeSlider");

const storyLines = $$(".story-line");
const birthdayTitle = $(".birthday-title");

const startJourney = $("#startJourney");

/* ==========================================================
   LOADER
========================================================== */

let percent = 0;

const loadingMessages = [

    "Collecting Stars...",

    "Adding Sparkles...",

    "Wrapping Memories...",

    "Preparing Cake...",

    "Filling Hearts...",

    "Almost Ready..."

];

function loaderAnimation(){

    const timer = setInterval(()=>{

        percent++;

        progress.style.width = percent + "%";

        loadingText.textContent = percent + "%";

        if(percent===20){

            $(".loader-content h2").textContent =
            loadingMessages[0];

        }

        if(percent===40){

            $(".loader-content h2").textContent =
            loadingMessages[1];

        }

        if(percent===60){

            $(".loader-content h2").textContent =
            loadingMessages[2];

        }

        if(percent===80){

            $(".loader-content h2").textContent =
            loadingMessages[3];

        }

        if(percent===90){

            $(".loader-content h2").textContent =
            loadingMessages[4];

        }

        if(percent>=100){

            clearInterval(timer);

            $(".loader-content h2").textContent =
            "Welcome Bindu ❤️";

            setTimeout(hideLoader,900);

        }

    },35);

}

function hideLoader(){

    loader.style.opacity="0";

    loader.style.pointerEvents="none";

    setTimeout(()=>{

        loader.style.display="none";

        startOpeningStory();

    },900);

}

/* ==========================================================
   STORY ANIMATION
========================================================== */

function showLine(index){

    if(index<storyLines.length){

        storyLines[index].classList.add("active");

        setTimeout(()=>{

            showLine(index+1);

        },2200);

    }

    else{

        setTimeout(()=>{

            birthdayTitle.classList.add("active");

        },900);

    }

}

function startOpeningStory(){

    showLine(0);

}

/* ==========================================================
   CUSTOM CURSOR
========================================================== */

window.addEventListener("mousemove",(e)=>{

    cursor.style.left=e.clientX+"px";
    cursor.style.top=e.clientY+"px";

    cursorGlow.style.left=e.clientX+"px";
    cursorGlow.style.top=e.clientY+"px";

});

window.addEventListener("mousedown",()=>{

    cursor.style.transform="translate(-50%,-50%) scale(.7)";

});

window.addEventListener("mouseup",()=>{

    cursor.style.transform="translate(-50%,-50%) scale(1)";

});

/* ==========================================================
   MUSIC
========================================================== */

volumeSlider.addEventListener("input",()=>{

    music.volume=volumeSlider.value;

});

musicBtn.addEventListener("click",()=>{

    if(music.paused){

        music.play();

        musicBtn.textContent="🔊";

    }

    else{

        music.pause();

        musicBtn.textContent="🎵";

    }

});

/* ==========================================================
   START JOURNEY BUTTON
========================================================== */

startJourney.addEventListener("click",()=>{

    window.scrollTo({

        top:window.innerHeight,

        behavior:"smooth"

    });

});

/* ==========================================================
   START
========================================================== */

window.addEventListener("load",()=>{

    loaderAnimation();

});
/* ==========================================================
   STAR FIELD GENERATOR
========================================================== */

function createStars(total = 180) {

    for (let i = 0; i < total; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.animationDuration =
            (2 + Math.random() * 5) + "s";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        particles.appendChild(star);

    }

}

/* ==========================================================
   FLOATING HEARTS
========================================================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (14 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (6 + Math.random() * 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

setInterval(createHeart, 700);

/* ==========================================================
   SPARKLES
========================================================== */

function createSparkle() {

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.style.left =
        Math.random() * 100 + "%";

    sparkle.style.top =
        Math.random() * 100 + "%";

    sparkle.style.animationDuration =
        (2 + Math.random() * 2) + "s";

    sparkles.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 4000);

}

setInterval(createSparkle, 250);

/* ==========================================================
   SHOOTING STARS
========================================================== */

function shootingStar() {

    const star = document.createElement("div");

    star.style.position = "fixed";

    star.style.width = "2px";

    star.style.height = "2px";

    star.style.borderRadius = "50%";

    star.style.background = "#fff";

    star.style.boxShadow =
        "0 0 15px white,0 0 30px #ff77c8";

    star.style.left =
        Math.random() * window.innerWidth + "px";

    star.style.top = "-20px";

    star.style.zIndex = "3";

    document.body.appendChild(star);

    let x = parseFloat(star.style.left);

    let y = -20;

    const speed = 8 + Math.random() * 5;

    function animate() {

        x += speed;

        y += speed;

        star.style.left = x + "px";

        star.style.top = y + "px";

        if (y < window.innerHeight + 100) {

            requestAnimationFrame(animate);

        } else {

            star.remove();

        }

    }

    animate();

}

setInterval(shootingStar, 4500);

/* ==========================================================
   FLOATING BUTTERFLIES
========================================================== */

function butterfly() {

    const fly = document.createElement("div");

    fly.innerHTML = "🦋";

    fly.style.position = "fixed";

    fly.style.left = "-40px";

    fly.style.top =
        Math.random() * window.innerHeight + "px";

    fly.style.fontSize =
        (18 + Math.random() * 10) + "px";

    fly.style.opacity = ".8";

    fly.style.pointerEvents = "none";

    fly.style.zIndex = "2";

    document.body.appendChild(fly);

    let x = -40;

    let y = parseFloat(fly.style.top);

    function moveButterfly() {

        x += 1.4;

        y += Math.sin(x / 30);

        fly.style.left = x + "px";

        fly.style.top = y + "px";

        if (x < window.innerWidth + 40) {

            requestAnimationFrame(moveButterfly);

        } else {

            fly.remove();

        }

    }

    moveButterfly();

}

setInterval(butterfly, 7000);

/* ==========================================================
   INITIALIZE BACKGROUND
========================================================== */

createStars();

createHeart();

createSparkle();
/* ==========================================================
   PART 1C
   SCROLL REVEAL + PARALLAX + INTERACTION ENGINE
========================================================== */


/* ==========================================================
   SCROLL REVEAL SYSTEM
========================================================== */


const revealElements = document.querySelectorAll(".reveal");


const revealObserver = new IntersectionObserver(

    (entries)=>{


        entries.forEach((entry)=>{


            if(entry.isIntersecting){


                entry.target.classList.add("active");


                revealObserver.unobserve(entry.target);


            }


        });


    },

    {

        threshold:0.15

    }

);



revealElements.forEach((element)=>{


    revealObserver.observe(element);


});





/* ==========================================================
   SMOOTH SECTION REVEAL
========================================================== */





/* ==========================================================
   MOUSE PARALLAX EFFECT
========================================================== */


const floatingObjects = document.querySelectorAll(

".star, .heart, .sparkle, .wish-heart"

);



window.addEventListener(

"mousemove",

(e)=>{


    const x =

    (window.innerWidth / 2 - e.clientX) / 50;



    const y =

    (window.innerHeight / 2 - e.clientY) / 50;



    floatingObjects.forEach((item,index)=>{


        const speed =

        (index % 5 + 1) * 0.3;



        item.style.transform =

        `translate(${x * speed}px,
        ${y * speed}px)`;


    });



}

);





/* ==========================================================
   CURSOR GLOW EFFECT
========================================================== */






/* ==========================================================
   CLICK RIPPLE EFFECT
========================================================== */


document.addEventListener(

"click",

(e)=>{


    const ripple=document.createElement("span");


    ripple.className="click-ripple";


    ripple.style.left=

    e.clientX+"px";


    ripple.style.top=

    e.clientY+"px";



    document.body.appendChild(ripple);



    setTimeout(()=>{


        ripple.remove();


    },1000);



}

);





/* ==========================================================
   KEYBOARD ACCESSIBILITY
========================================================== */


document.addEventListener(

"keydown",

(e)=>{


    if(e.key==="Escape"){


        document.querySelectorAll(

        "#wishPopup,#messagePopup,#imageModal"

        )

        .forEach((popup)=>{


            popup.style.display="none";


        });


    }


});





/* ==========================================================
   REDUCED MOTION SUPPORT
========================================================== */


const reduceMotion = window.matchMedia(

"(prefers-reduced-motion: reduce)"

);



if(reduceMotion.matches){


    document.documentElement.style.scrollBehavior="auto";


}
/* ==========================================================
   PART 2A
   LOVE NOTES + SECRET LETTER + WISH TREE + WISHING STARS
========================================================== */


/* ==========================================================
   LOVE NOTES INTERACTION
========================================================== */


const loveNotes = document.querySelectorAll(".note-envelope");


loveNotes.forEach((note)=>{


    note.addEventListener("click",()=>{


        note.classList.toggle("opened");


    });


});



/* ==========================================================
   SECRET LETTER UNLOCK
========================================================== */


const unlockLetter = document.getElementById("unlockLetter");

const letterContent = document.getElementById("letterContent");



if(unlockLetter && letterContent){


    unlockLetter.addEventListener("click",()=>{


        letterContent.style.display="block";


        unlockLetter.innerHTML="💖 Letter Opened";


        unlockLetter.disabled=true;



    });


}



/* ==========================================================
   WISH TREE HEART WISHES
========================================================== */


const treeHearts = document.querySelectorAll(".wish-heart");


const treeWishes=[

"May your dreams become reality ✨",

"May your smile stay forever beautiful ❤️",

"May success follow you everywhere 🌟",

"May happiness fill every moment of your life 💖",

"May you always have the courage to chase your dreams 🌈",

"May every day bring a new reason to smile 🌸",

"May your future be brighter than the stars ⭐",

"May kindness always return to you 💕"

];



treeHearts.forEach((heart)=>{


    heart.addEventListener("click",()=>{


        const randomWish =

        treeWishes[

        Math.floor(Math.random()*treeWishes.length)

        ];



        showWishMessage(randomWish);



    });


});



/* ==========================================================
   WISHING STARS GENERATOR
========================================================== */


const starField = document.getElementById("starField");


const starWishes=[

"May your heart always be filled with happiness ❤️",

"May every dream you see become possible ✨",

"May your life be full of beautiful surprises 🌸",

"May you always believe in yourself 🌟",

"May your smile brighten every room 💖",

"May success find you in every journey 🌈",

"May you create unforgettable memories 📖",

"May your kindness inspire everyone around you 💕",

"May every challenge make you stronger 💪",

"May peace always stay with you 🕊️",

"May your happiness have no limits ✨",

"May this year bring endless opportunities 🌟",

"May your dreams touch the sky 🚀",

"May you always find reasons to celebrate 🎉",

"May your future be magical 💫",

"May love surround you always ❤️",

"May your confidence grow every day 🌸",

"May your hard work bring success 🏆",

"May every sunrise bring hope ☀️",

"May your journey be beautiful 🌍",

"May your laughter never disappear 😊",

"May you achieve everything you wish for ⭐",

"May your life be filled with wonderful moments 💎",

"May your heart remain pure forever 💖",

"May happiness follow your path 🌺",

"May your dreams shine brighter than stars ✨",

"May you inspire people with your strength 🌟",

"May your birthday start a beautiful chapter 📖",

"May every wish you make come true 🎂",

"May you always remember how special you are ❤️"

];



function createWishStars(){


    if(!starField) return;



    starWishes.forEach((wish)=>{


        const star=document.createElement("span");


        star.className="wish-star";


        star.style.left=

        Math.random()*90+"%";


        star.style.top=

        Math.random()*90+"%";



        star.addEventListener("click",()=>{


            showWishMessage(wish);



            star.style.transform=

            "scale(0)";


            setTimeout(()=>{


                star.remove();


            },500);



        });



        starField.appendChild(star);



    });


}



createWishStars();



/* ==========================================================
   COMMON WISH POPUP FUNCTION
========================================================== */


function showWishMessage(message){


    const popup=

    document.getElementById("wishPopup");


    const text=

    document.getElementById("wishText");



    if(popup && text){


        text.innerHTML=message;


        popup.style.display="flex";


    }


}



const closeWish=

document.getElementById("closeWish");



if(closeWish){


    closeWish.addEventListener("click",()=>{


        document.getElementById("wishPopup").style.display="none";


    });


}
/* ==========================================================
   PART 2B
   HEART GAME + GIFT + CAKE + BALLOONS
========================================================== */


/* ==========================================================
   HEART COLLECTION GAME
========================================================== */


const heartArea = document.getElementById("heartArea");

const heartCountDisplay = document.getElementById("heartCount");


let collectedHearts = 0;


function createCollectHeart(){


    if(!heartArea) return;



    if(collectedHearts >= 5) return;



    const heart = document.createElement("div");


    heart.className="collect-heart";


    heart.innerHTML="❤️";



    heart.style.left=

    Math.random()*85+"%";


    heart.style.top=

    Math.random()*80+"%";



    heart.addEventListener("click",()=>{


        collectedHearts++;



        heartCountDisplay.innerHTML=

        `${collectedHearts} / 5`;



        heart.style.transform=

        "scale(2)";



        heart.style.opacity="0";



        setTimeout(()=>{


            heart.remove();


        },300);



        if(collectedHearts===5){


            unlockGift();


        }



    });



    heartArea.appendChild(heart);


}



let heartGenerator=setInterval(()=>{


    if(collectedHearts<5){


        createCollectHeart();


    }


},1200);





/* ==========================================================
   GIFT UNLOCK
========================================================== */


const giftBox = document.getElementById("giftBox");

const giftMessage = document.getElementById("giftMessage");



let giftUnlocked=false;



function unlockGift(){


    giftUnlocked=true;



    if(giftBox){


        giftBox.style.animation=

        "giftReveal 1s infinite";


    }


}



if(giftBox){


    giftBox.addEventListener("click",()=>{


        if(giftUnlocked){


            giftBox.style.display="none";


            giftMessage.style.display="block";


            createConfetti();



        }

        else{


            alert(

            "Collect 5 glowing hearts first ❤️"

            );


        }



    });


}





/* ==========================================================
   CAKE BUTTON
========================================================== */


const blowButton=

document.getElementById("blowCandles");



if(blowButton){


    blowButton.addEventListener("click",()=>{


        blowButton.innerHTML=

        "✨ Candles Blown! ✨";



        blowButton.disabled=true;



        createConfetti();



        showWishMessage(

        "Your wish is on its way to the universe 🌟"

        );


    });


}





/* ==========================================================
   BALLOON GAME
========================================================== */


const balloonContainer=

document.getElementById("balloonContainer");



const balloonMessages=[


"Your smile is magical ❤️",

"Keep chasing your dreams ✨",

"You are truly special 🌸",

"Never stop believing in yourself 🌟",

"May happiness follow you always 💖",

"Another year of beautiful memories 🎂",

"You deserve all the happiness 🌈"

];





function createBalloon(){


    if(!balloonContainer) return;



    const balloon=document.createElement("div");


    balloon.className="balloon";



    balloon.style.left=

    Math.random()*90+"%";



    balloon.style.animationDuration=

    (5+Math.random()*5)+"s";



    balloon.addEventListener("click",()=>{


        const message=

        balloonMessages[

        Math.floor(

        Math.random()*balloonMessages.length

        )

        ];



        showWishMessage(message);



        balloon.style.transform=

        "scale(0)";



        setTimeout(()=>{


            balloon.remove();


        },300);



    });



    balloonContainer.appendChild(balloon);



    setTimeout(()=>{


        balloon.remove();


    },10000);



}



setInterval(()=>{


    createBalloon();


},1500);





/* ==========================================================
   CONFETTI EFFECT
========================================================== */


function createConfetti(){


    for(let i=0;i<80;i++){


        const piece=document.createElement("span");


        piece.className="confetti";



        piece.style.left=

        Math.random()*100+"vw";



        piece.style.top="-20px";



        piece.style.animationDuration=

        (2+Math.random()*3)+"s";



        document.body.appendChild(piece);



        setTimeout(()=>{


            piece.remove();


        },5000);



    }


}
/* ==========================================================
   PART 2C
   FINALE + MUSIC + FIREWORKS + EASTER EGG
========================================================== */


/* ==========================================================
   MUSIC CONTROL
========================================================== */







/* ==========================================================
   FIREWORKS SYSTEM
========================================================== */


function createFirework(){


    const firework=document.createElement("div");


    firework.className="firework";


    firework.style.left=

    Math.random()*100+"vw";


    firework.style.top=

    Math.random()*70+"vh";



    document.body.appendChild(firework);



    for(let i=0;i<25;i++){


        const particle=document.createElement("span");


        particle.className="firework-particle";


        const angle=

        Math.random()*Math.PI*2;



        const distance=

        50+Math.random()*120;



        particle.style.setProperty(

        "--x",

        Math.cos(angle)*distance+"px"

        );


        particle.style.setProperty(

        "--y",

        Math.sin(angle)*distance+"px"

        );



        firework.appendChild(particle);



    }



    setTimeout(()=>{


        firework.remove();


    },1500);



}



function startFireworks(){


    for(let i=0;i<8;i++){


        setTimeout(()=>{


            createFirework();


        },i*400);


    }


}





/* ==========================================================
   FINAL SECTION OBSERVER
========================================================== */


const finaleSection=

document.getElementById("finale");



if(finaleSection){


    const finaleObserver=

    new IntersectionObserver((entries)=>{


        entries.forEach(entry=>{


            if(entry.isIntersecting){


                startFireworks();


                finaleSection.classList.add(

                "final-glow"

                );


            }


        });


    },


    {


        threshold:.5


    });



    finaleObserver.observe(finaleSection);


}





/* ==========================================================
   KONAMI EASTER EGG
========================================================== */


let konamiCode=[];


const secretCode=[

"ArrowUp",

"ArrowUp",

"ArrowDown",

"ArrowDown",

"ArrowLeft",

"ArrowRight",

"ArrowLeft",

"ArrowRight",

"b",

"a"

];



document.addEventListener("keydown",(e)=>{


    konamiCode.push(e.key);



    konamiCode.splice(

    -secretCode.length-1,

    konamiCode.length-secretCode.length

    );



    if(

    konamiCode.join(",")

    ===

    secretCode.join(",")

    ){


        const secret=

        document.getElementById(

        "konamiMessage"

        );



        if(secret){


            secret.style.display="flex";


            startFireworks();


        }


    }


});





/* ==========================================================
   HOLD HEART SECRET
========================================================== */


let heartClicks=0;



document.addEventListener("click",(e)=>{


    if(e.target.classList.contains("wish-heart")){


        heartClicks++;


        if(heartClicks>=5){


            showWishMessage(

            "✨ You discovered a hidden birthday magic ✨"

            );


            heartClicks=0;


        }


    }


});
/* ==========================================================
   FINALE MUSIC CHANGE
========================================================== */

const finale = document.getElementById("finale");


if(finale && backgroundMusic){


    const musicChangeObserver = new IntersectionObserver(

    (entries)=>{


        entries.forEach(entry=>{


            if(entry.isIntersecting){


                backgroundMusic.src =
                "assets/happy-birthday.mp3";


                backgroundMusic.play();


            }


        });


    },

    {
        threshold:0.5
    }


    );


    musicChangeObserver.observe(finale);


}