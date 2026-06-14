import gsap from "gsap";

let count = 0;

const loaderCount = document.querySelector(".loading h1");

const interval = setInterval(() => {
    count++;

    loaderCount.innerHTML = `${count}%`;

    if (count === 100) {
        clearInterval(interval);
        LoadingAnimation();
    }
}, 20);

function LoadingAnimation() {
    const tl = gsap.timeline();

    tl.to(".loading h1", {
        opacity: 0,
        duration: 1,
        ease: "power2.out",
    })
        .to(".loading",{
                y: "-100%",
                duration: 1,
                ease: "power2.out",
            },
            "-=.8")
        .from(".hero-image img", {
            scale: 1.2,
            duration: 0.9,
            ease: "expo.inOut",
        },'-=.4')
        .from(".heading h1", {
            yPercent: 100,
            opacity: 0,
            duration: 0.7,
            ease: "expo.out",
        })
        .from(".subheading h2", {
            opacity: 0,
            yPercent: 100,
            duration: 0.7,
            ease: "expo.out",
        });
}
