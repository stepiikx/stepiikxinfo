/* LANGUAGE */

function toggleLanguages(){

    const menu = document.getElementById("languageMenu");

    if(menu.style.display === "flex"){
        menu.style.display = "none";
    }else{
        menu.style.display = "flex";
    }

}

/* ABOUT + CONTACT */

const aboutSection = document.getElementById("about");
const contactSection = document.getElementById("contact");

aboutSection.style.display = "none";
contactSection.style.display = "none";

function showAbout(){

    aboutSection.style.display = "flex";

    contactSection.style.display = "none";

    aboutSection.scrollIntoView({
        behavior:"smooth"
    });

}

function showContact(){

    contactSection.style.display = "flex";

    aboutSection.style.display = "none";

    contactSection.scrollIntoView({
        behavior:"smooth"
    });

}

/* STARFIELD */

const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{

    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;

});

const mouse = {

    x:w/2,
    y:h/2

};

window.addEventListener("mousemove",(e)=>{

    mouse.x = e.clientX;
    mouse.y = e.clientY;

});

const stars = [];

for(let i=0;i<180;i++){

    stars.push({

        x:Math.random()*w,
        y:Math.random()*h,

        size:Math.random()*2,

        speed:(Math.random()*0.08)+0.01,

        opacity:(Math.random()*0.6)+0.1

    });

}

function animate(){

    ctx.clearRect(0,0,w,h);

    stars.forEach(star=>{

        star.y += star.speed;

        if(star.y > h){

            star.y = -10;
            star.x = Math.random()*w;

        }

        ctx.beginPath();

        ctx.arc(star.x,star.y,star.size,0,Math.PI*2);

        ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;

        ctx.fill();

    });

    requestAnimationFrame(animate);

}

animate();