/////////////////////
// Intro Animations
/////////////////////
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".features .featureRow .image svg path").forEach((path, i) => {
    gsap.fromTo(path, 
        { 
            rotation: -10,
            x: 100,
            y: 100,
            opacity: 0
        },
        { 
            rotation: 0,
            x: 100,
            y: 100,
            opacity: 1,
            duration: 0.5,
            ease: "power2.out",
            scrollTrigger: {
                trigger: path,
                start: "top bottom-=100",
                end: "bottom top+=100",
                toggleActions: "play none none reverse"
            },
            onComplete: () => {
                path.classList.add("active");
            }
        }
    );
});