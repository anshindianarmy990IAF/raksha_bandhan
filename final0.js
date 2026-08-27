/* =========================================
   RAKSHA BANDHAN SURPRISE
========================================= */


let currentCollage = 1;


/* =========================================
   OPEN MEMORY PAGE
========================================= */

function openMemories() {

    document
        .getElementById("openingPage")
        .classList.add("hidden");


    document
        .getElementById("memoryPage")
        .classList.remove("hidden");


    updateNavigation();

}


/* =========================================
   NEXT COLLAGE
========================================= */

function nextCollage() {

    if (currentCollage < 3) {

        document
            .getElementById(
                "collage" +
                currentCollage
            )
            .classList.add("hidden");


        currentCollage++;


        document
            .getElementById(
                "collage" +
                currentCollage
            )
            .classList.remove("hidden");


        updateNavigation();

        return;

    }


    /* LAST COLLAGE → FINAL PAGE */

    document
        .getElementById("memoryPage")
        .classList.add("hidden");


    document
        .getElementById("finalPage")
        .classList.remove("hidden");

}


/* =========================================
   PREVIOUS COLLAGE
========================================= */

function previousCollage() {

    if (currentCollage > 1) {

        document
            .getElementById(
                "collage" +
                currentCollage
            )
            .classList.add("hidden");


        currentCollage--;


        document
            .getElementById(
                "collage" +
                currentCollage
            )
            .classList.remove("hidden");


        updateNavigation();

    }

}


/* =========================================
   NAVIGATION BUTTON STATE
========================================= */

function updateNavigation() {

    const backButton =
        document.getElementById(
            "backButton"
        );


    if (currentCollage === 1) {

        backButton.style.visibility =
            "hidden";

    } else {

        backButton.style.visibility =
            "visible";

    }

}


/* =========================================
   CELEBRATION CANVAS
========================================= */

const canvas =
    document.getElementById(
        "celebrationCanvas"
    );


const ctx =
    canvas.getContext("2d");


let particles = [];


/* =========================================
   RESIZE CANVAS
========================================= */

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);


/* =========================================
   CREATE CELEBRATION
========================================= */

function createCelebration() {

    particles = [];


    for (
        let burst = 0;
        burst < 5;
        burst++
    ) {

        const centerX =
            Math.random() *
            canvas.width;


        const centerY =
            80 +
            Math.random() *
            (canvas.height * 0.35);


        for (
            let i = 0;
            i < 45;
            i++
        ) {

            const angle =
                Math.random() *
                Math.PI *
                2;


            const speed =
                2 +
                Math.random() *
                5;


            particles.push({

                x: centerX,

                y: centerY,

                vx:
                    Math.cos(angle) *
                    speed,

                vy:
                    Math.sin(angle) *
                    speed,

                life:
                    80 +
                    Math.random() *
                    50,

                size:
                    2 +
                    Math.random() *
                    4

            });

        }

    }


    animateCelebration();

}


/* =========================================
   ANIMATE
========================================= */

function animateCelebration() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    particles.forEach(
        particle => {

            particle.x +=
                particle.vx;


            particle.y +=
                particle.vy;


            particle.vy +=
                0.08;


            particle.life--;


            ctx.globalAlpha =
                Math.max(
                    particle.life / 120,
                    0
                );


            ctx.beginPath();


            ctx.arc(
                particle.x,
                particle.y,
                particle.size,
                0,
                Math.PI * 2
            );


            ctx.fillStyle =
                `hsl(${Math.random() * 360}, 80%, 60%)`;


            ctx.fill();

        }
    );


    ctx.globalAlpha = 1;


    particles =
        particles.filter(
            particle =>
                particle.life > 0
        );


    if (particles.length > 0) {

        requestAnimationFrame(
            animateCelebration
        );

    } else {

        ctx.clearRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }

}


/* =========================================
   START CELEBRATION
========================================= */

window.addEventListener(
    "load",
    function() {

        setTimeout(
            createCelebration,
            300
        );


        updateNavigation();

    }
);