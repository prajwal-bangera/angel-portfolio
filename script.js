// 1. Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 3.5, // Very slow and smooth duration
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    mouseMultiplier: 0.4, // Reduce scroll wheel speed for smoothness
    smoothTouch: true, // Enable smooth scrolling on touch devices
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Typing animation logic removed in favor of static bio


// 3. Entry Animations with GSAP
gsap.registerPlugin(ScrollTrigger, TextPlugin);

document.addEventListener("DOMContentLoaded", () => {
    
    // Animate Header
    gsap.from(".glass-header", {
        y: -100,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.5
    });

    // Menu Toggle & Throwing Animation
    const menuBtn = document.querySelector('.menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburgerSpans = document.querySelectorAll('.hamburger span');

    let isMenuOpen = false;

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            
            if (isMenuOpen) {
                // Change hamburger to X
                gsap.to(hamburgerSpans[0], { y: 7, rotation: 45, duration: 0.3 });
                gsap.to(hamburgerSpans[1], { opacity: 0, duration: 0.3 });
                gsap.to(hamburgerSpans[2], { y: -7, rotation: -45, duration: 0.3, width: "100%" });
                
                // Show menu container
                navMenu.classList.add('active');
                gsap.to(navMenu, { opacity: 1, duration: 0.1 });
                
                // Throwing effect right to left
                gsap.fromTo(navLinks, 
                    { x: 50, opacity: 0, scale: 0.8 },
                    { x: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" }
                );
            } else {
                // Change X back to hamburger
                gsap.to(hamburgerSpans[0], { y: 0, rotation: 0, duration: 0.3 });
                gsap.to(hamburgerSpans[1], { opacity: 1, duration: 0.3 });
                gsap.to(hamburgerSpans[2], { y: 0, rotation: 0, duration: 0.3, width: "70%" });
                
                // Hide menu links (slide back right)
                gsap.to(navLinks, {
                    x: 50, opacity: 0, duration: 0.3, stagger: -0.05, ease: "power2.in",
                    onComplete: () => {
                        navMenu.classList.remove('active');
                        gsap.set(navMenu, { opacity: 0 });
                    }
                });
            }
        });
    }

    // Split Name for Letter Animation
    const nameElement = document.querySelector('.name');
    if (nameElement) {
        const text = nameElement.textContent;
        nameElement.innerHTML = '';
        nameElement.style.perspective = "1000px";
        
        [...text].forEach(char => {
            const span = document.createElement('span');
            if (char === ' ') {
                span.innerHTML = '&nbsp;';
            } else {
                span.textContent = char;
            }
            span.style.display = 'inline-block';
            span.classList.add('name-letter');
            nameElement.appendChild(span);
        });
    }

    // Reveal Left Side Content Container
    gsap.to(".hero-left", { opacity: 1, duration: 0.1 });
    
    // Smooth, slow 3D letter drop from top with intense flipping
    gsap.from(".name-letter", {
        opacity: 0,
        y: -window.innerHeight, 
        rotationX: 720, // Double flip
        rotationY: 360, // Full spin
        rotationZ: 45, // Slight angle tumble
        scale: 1.5,
        duration: 1.5, // Slightly slower drop
        stagger: 0.2, // Slightly slower ripple
        ease: "power2.out", // Smooth landing (no bounce)
        delay: 0.2
    });

    // Animate rest of hero elements (except bio)
    gsap.from(".greeting, .actions", {
        opacity: 0,
        y: 20,
        duration: 1.2,
        stagger: 0.1,
        ease: "power2.out",
        delay: 0.6
    });

    // Premium Slow Typing Effect for Bio
    const bioText = "AI & Machine Learning student specializing in AI-powered products, Computer Vision, and Generative AI. Founder of a women’s wellness startup, driven by innovation and technology-led solutions.";
    const bioElement = document.querySelector('.bio');
    if (bioElement) {
        bioElement.textContent = ""; // Clear text initially
        gsap.to(".bio", {
            duration: 4.5, // Slow, premium typing speed
            text: bioText,
            ease: "none",
            delay: 1.5 // Wait for the name to start dropping
        });
    }

    // Reveal Right Side (Portrait)
    gsap.from(".portrait-wrapper", {
        opacity: 0,
        scale: 0.95,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.8
    });

    // Reveal Orbit Rings
    gsap.from(".orbit", {
        opacity: 0,
        duration: 2,
        delay: 1.2
    });
});

// Animate Stats when scrolled into view
gsap.from(".stat-item", {
    scrollTrigger: {
        trigger: ".stats-grid",
        start: "top 85%"
    },
    opacity: 0,
    y: 30,
    duration: 1,
    stagger: 0.1,
    ease: "power2.out"
});


// 4. Neural Network Canvas Background
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
    
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }
        
        this.x += this.directionX;
        this.y += this.directionY;
        
        this.draw();
    }
}

function init() {
    particlesArray = [];
    // Adjust density based on screen size
    let numberOfParticles = (canvas.height * canvas.width) / 12000; 
    
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 1.5) + 0.5;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.4) - 0.2;
        let directionY = (Math.random() * 0.4) - 0.2;
        let color = 'rgba(0, 198, 255, 0.5)'; // Blue tint matching gradient
        
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                           ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                           
            // Distance threshold for connection
            if (distance < (canvas.width / 8) * (canvas.height / 8)) {
                opacityValue = 1 - (distance / 20000);
                ctx.strokeStyle = `rgba(0, 198, 255, ${opacityValue * 0.2})`; // Faint blue lines
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

function animateCanvas() {
    requestAnimationFrame(animateCanvas);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

window.addEventListener('resize', function() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    init();
});

// Start Canvas Animation
init();
animateCanvas();

// --------------------------------------------------------------------------
// About Section Animations
// --------------------------------------------------------------------------

// Generate and Animate Bubbles
const bubblesContainer = document.getElementById('bubbles-container');
if (bubblesContainer) {
    const bubbleCount = 20; // Number of bubbles
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        // Randomize starting properties
        const size = Math.random() * 150 + 50; // Size between 50px and 200px
        const startX = Math.random() * 100; // 0% to 100% of container width
        const startY = Math.random() * 100; // 0% to 100% of container height
        
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${startX}%`;
        bubble.style.top = `${startY}%`;
        
        bubblesContainer.appendChild(bubble);
        
        // GSAP Infinite Floating Animation
        gsap.to(bubble, {
            x: (Math.random() - 0.5) * 300, // Drift horizontally
            y: (Math.random() - 0.5) * 300, // Drift vertically
            scale: Math.random() * 0.5 + 0.8, // Gentle pulsing
            opacity: Math.random() * 0.1 + 0.05, // Very low opacity
            duration: Math.random() * 15 + 15, // Very slow (15-30s)
            repeat: -1,
            yoyo: true, // Go back and forth
            ease: "sine.inOut",
            delay: Math.random() * 5
        });
    }
}

// ScrollTrigger for About Subtitle
gsap.from(".about-subtitle", {
    scrollTrigger: {
        trigger: ".about-section",
        start: "top 70%",
    },
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: "power3.out"
});

// Complex Name Drop Animation (Hero -> About)
function setupNameDrop() {
    const heroName = document.querySelector('.name');
    const targetName = document.querySelector('.about-name');
    
    if(!heroName || !targetName) return;

    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".about-section",
            start: "top 90%", // Start animating when About section enters viewport
            end: "top 20%", // End when the section reaches the top area
            scrub: 1, // Smooth scrub
            invalidateOnRefresh: true // Recalculate coordinates on resize
        }
    });

    tl.to(heroName, {
        x: () => {
            const hRect = heroName.getBoundingClientRect();
            const tRect = targetName.getBoundingClientRect();
            return tRect.left - hRect.left;
        },
        y: () => {
            const hRect = heroName.getBoundingClientRect();
            const tRect = targetName.getBoundingClientRect();
            // Calculate absolute document distance
            const hTop = hRect.top + window.scrollY;
            const tTop = tRect.top + window.scrollY;
            return tTop - hTop;
        },
        scale: () => {
            const hRect = heroName.getBoundingClientRect();
            const tRect = targetName.getBoundingClientRect();
            return tRect.width / hRect.width;
        },
        transformOrigin: "top left",
        ease: "none" // Linear movement tied to scroll
    }, 0);
    
    // Dissolve the 3D shadow into a clean 2D glow
    tl.to(".name-letter", {
        textShadow: "0 0 20px rgba(14, 165, 233, 0.4)",
        ease: "none"
    }, 0);
}

setupNameDrop();

// Complex Image Drop Animation (Hero -> About)
function setupImageDrop() {
    const heroImage = document.querySelector('.portrait img');
    const targetWrapper = document.querySelector('.about-image-wrapper');
    const heroGlow = document.querySelector('.portrait-glow');
    
    if(!heroImage || !targetWrapper) return;

    // Set target wrapper to invisible initially
    gsap.set(targetWrapper, { opacity: 0 });

    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".about-section",
            start: "top 90%", // Start animating when About section enters viewport
            end: "top 20%", // End when the section reaches the top area
            scrub: 1, // Smooth scrub
            invalidateOnRefresh: true // Recalculate coordinates on resize
        }
    });

    // Animate Hero Image down and scale it
    tl.to(heroImage, {
        x: () => {
            const hRect = heroImage.getBoundingClientRect();
            const tRect = targetWrapper.getBoundingClientRect();
            // Center to Center X difference
            return (tRect.left + tRect.width/2) - (hRect.left + hRect.width/2);
        },
        y: () => {
            const hRect = heroImage.getBoundingClientRect();
            const tRect = targetWrapper.getBoundingClientRect();
            // Center to Center Y absolute document difference
            const hCenterY = hRect.top + window.scrollY + hRect.height/2;
            const tCenterY = tRect.top + window.scrollY + tRect.height/2;
            return tCenterY - hCenterY;
        },
        scale: () => {
            // Scale based on height to ensure it fits the circle
            const hRect = heroImage.getBoundingClientRect();
            const tRect = targetWrapper.getBoundingClientRect();
            return tRect.height / hRect.height;
        },
        opacity: 0, // Crossfade out
        filter: "contrast(1.15) saturate(1.15) drop-shadow(0 0 0 rgba(0,0,0,0))", // Remove glow and shadow
        ease: "none" // Linear movement tied to scroll
    }, 0);

    // Fade out hero glow
    if (heroGlow) {
        tl.to(heroGlow, { opacity: 0, ease: "none" }, 0);
    }

    // Fade in target image
    tl.to(targetWrapper, {
        opacity: 1,
        ease: "power2.in" // Fade in mainly at the end of the scroll
    }, 0);
}

setupImageDrop();

// Reveal Floating Socials on scroll with a throwing effect
let socialsAnim = gsap.fromTo(".floating-socials .social-icon", 
    { x: 100, opacity: 0 },
    { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)", paused: true }
);

ScrollTrigger.create({
    trigger: ".about-section",
    start: "top 80%", // Triggers when the top of the About section hits 80% down the viewport
    onEnter: () => {
        const container = document.querySelector('.floating-socials');
        container.style.opacity = 1;
        container.style.pointerEvents = 'auto';
        socialsAnim.restart();
    },
    onLeaveBack: () => {
        const container = document.querySelector('.floating-socials');
        container.style.opacity = 0;
        container.style.pointerEvents = 'none';
        socialsAnim.pause(0); // Reset animation state to hidden
    }
});

// --------------------------------------------------------------------------
// Skills Section Animations (Zigzag Timeline)
// --------------------------------------------------------------------------

// Draw the timeline line passing through
gsap.to(".timeline-progress", {
    scrollTrigger: {
        trigger: ".skills-container",
        start: "top 70%", // Start when container comes into view
        toggleActions: "play none none reverse" // Replay the passing line when scrolling back
    },
    height: "100%", // Animates height for vertical timeline
    duration: 1.5,
    ease: "power2.inOut"
});

// Animate zigzag cards sliding in from the sides (throwing effect)
const allSkillCards = document.querySelectorAll('.skill-card');

allSkillCards.forEach((card, index) => {
    // Determine the starting side based on the class
    const isLeft = card.classList.contains('left');
    
    gsap.fromTo(card, 
        { 
            x: isLeft ? "-100vw" : "100vw", // Start off-screen left or right
            opacity: 0,
            rotation: isLeft ? -15 : 15 // Add a slight tilt for the "throw" effect
        },
        {
            scrollTrigger: {
                trigger: ".skills-container", // Trigger all cards when section enters
                start: "top 70%",
                toggleActions: "play none none reverse",
                onLeaveBack: () => {
                    // Hide connectors immediately when scrolling back up
                    card.classList.remove('show-connectors');
                }
            },
            x: 0,
            opacity: 1,
            rotation: 0,
            duration: 1.0,
            ease: "back.out(1.5)", // Throw / bounce-back effect
            delay: index * 0.2, // Cascade one by one
            onComplete: () => {
                // Reveal the connecting lines only after the card has landed
                card.classList.add('show-connectors');
            }
        }
    );
});

// --------------------------------------------------------------------------
// Experience Section Animations
// --------------------------------------------------------------------------
const expCards = document.querySelectorAll('.exp-card');

expCards.forEach((card, index) => {
    // 1. Slide up the card itself
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 80, // Slide up from bottom
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: index * 0.1 // Slight stagger if multiple cards enter at once
    });

    // 2. Typing effect for the bullet points inside this card
    const listItems = card.querySelectorAll('.exp-details li');
    listItems.forEach((li, i) => {
        const originalText = li.innerText;
        li.innerText = ""; // Clear text initially for the typing effect

        gsap.to(li, {
            scrollTrigger: {
                trigger: card, // Trigger typing when the card comes into view
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            duration: 1.5, // Typing speed
            text: originalText, // Type out the original text
            ease: "none",
            delay: (index * 0.1) + 0.5 + (i * 0.5) // Start typing after card enters, stagger each bullet
        });
    });
});

// --------------------------------------------------------------------------
// 5-Shaped SVG Snake Timeline Animation
// --------------------------------------------------------------------------
function initSnakeTimeline() {
    const container = document.querySelector('.snake-layout');
    if (!container) return;
    const cards = container.querySelectorAll('.snake-card');
    const progPath = document.getElementById('snake-progress-path');
    const maskPath = document.getElementById('snake-mask-path');
    const glowHead = document.querySelector('.snake-glow-head');
    const svg = document.getElementById('snake-svg');
    
    if (!cards.length || !progPath || !maskPath) return;

    function drawPath() {
        const cRect = container.getBoundingClientRect();
        
        svg.style.height = `${cRect.height}px`;
        svg.style.overflow = 'visible'; // CRITICAL: allows drawing outside (e.g. up to title and down past padding)
        
        const isMobile = window.innerWidth <= 768;
        // Keep a uniform padding so the line connects perfectly to the nodes and stays away from social icons
        const leftX = Math.max(20, cRect.width * 0.05);
        const rightX = Math.min(cRect.width - 20, cRect.width * 0.95);
        const centerX = cRect.width / 2;
        
        // Calculate start position relative to the title!
        const titleEl = document.querySelector('.experience-title');
        let startY = 0;
        if (titleEl) {
            const tRect = titleEl.getBoundingClientRect();
            startY = (tRect.bottom - cRect.top) + 15; // 15px below the title
        }
        
        let pathD = `M ${centerX},${startY} `; 
        let prevBottomY = 0;
        
        // Remove existing nodes to recreate them accurately on resize
        container.querySelectorAll('.snake-year-node').forEach(n => n.remove());
        
        cards.forEach((card, i) => {
            const rect = card.getBoundingClientRect();
            const currentTopY = i === 0 ? (rect.top - cRect.top) - 32 : prevBottomY; 
            
            let currentBottomY;
            const nextCard = cards[i + 1];
            if (nextCard) {
                const nextRect = nextCard.getBoundingClientRect();
                currentBottomY = (rect.bottom - cRect.top) + ((nextRect.top - rect.bottom) / 2);
            } else {
                currentBottomY = (rect.bottom - cRect.top) + 32;
            }

            if (window.innerWidth > 768 && i === 2) {
                currentBottomY -= 40;
            }
            
            if (i === 0) {
                // Drop straight from center to the top of card 0, then turn right!
                pathD += `L ${centerX},${currentTopY} `;
                pathD += `L ${rightX},${currentTopY} `;
                pathD += `L ${rightX},${currentBottomY} `;
                pathD += `L ${leftX},${currentBottomY} `;
            } else if (i % 2 === 1) { 
                // Odd cards (1, 3) - start at leftX, go down left side, turn right
                pathD += `L ${leftX},${currentBottomY} `;
                if (i !== cards.length - 1) {
                    pathD += `L ${rightX},${currentBottomY} `;
                }
            } else { 
                // Even cards (2, 4) - start at rightX, go down right side, turn left
                pathD += `L ${rightX},${currentBottomY} `;
                if (i !== cards.length - 1) {
                    pathD += `L ${leftX},${currentBottomY} `;
                }
            }
            
            // Create Year Node
            const yearNode = document.createElement('div');
            yearNode.className = 'snake-year-node';
            
            const dateText = card.querySelector('.exp-date').innerText;
            const yearMatch = dateText.match(/\d{4}/);
            yearNode.innerText = yearMatch ? yearMatch[0] : 'Year';
            
            // Place nodes dynamically perfectly on corners
            if (window.innerWidth <= 768) {
                // On mobile, zig-zag nodes (2025 on right, 2024 on left, 2026 on right)
                let cardTopY = (rect.top - cRect.top) + 32; // vertically inside the card
                if (i === 2) {
                    cardTopY += 50; // top increase for 2026 only!
                }
                yearNode.style.top = `${cardTopY}px`;
                yearNode.style.left = (i % 2 === 0) ? `${rightX}px` : `${leftX}px`;
            } else {
                if (i === 0) {
                    yearNode.style.top = `${currentTopY}px`;
                    yearNode.style.left = `${rightX}px`;
                } else if (i === cards.length - 1) {
                    // The absolute last card node goes exactly at the END of the snake line!
                    yearNode.style.top = `${currentBottomY}px`;
                    yearNode.style.left = i % 2 === 1 ? `${leftX}px` : `${rightX}px`;
                } else {
                    // Middle cards have node at their top corner
                    yearNode.style.top = `${currentTopY}px`;
                    yearNode.style.left = i % 2 === 1 ? `${leftX}px` : `${rightX}px`;
                }
            }
            
            container.appendChild(yearNode);
            prevBottomY = currentBottomY;
        });
        
        progPath.setAttribute('d', pathD);
        maskPath.setAttribute('d', pathD);
        
        return pathD;
    }
    
    setTimeout(() => {
        drawPath();
        
        const pathLength = maskPath.getTotalLength();
        maskPath.style.strokeDasharray = pathLength;
        maskPath.style.strokeDashoffset = pathLength;
        
        gsap.to(maskPath, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
                trigger: container,
                start: "top 60%",
                end: "100% bottom",
                scrub: 1,
                onUpdate: (self) => {
                    const currentLength = pathLength * self.progress;
                    const point = maskPath.getPointAtLength(currentLength);
                    glowHead.style.opacity = self.progress > 0 && self.progress < 1 ? 1 : 0;
                    glowHead.style.left = `${point.x}px`;
                    glowHead.style.top = `${point.y}px`;
                    
                    // Reveal year nodes as line reaches them
                    container.querySelectorAll('.snake-year-node').forEach(node => {
                        const nodeTop = parseFloat(node.style.top);
                        if (self.progress > 0.99 || point.y >= nodeTop - 30) {
                            node.classList.add('visible');
                        } else {
                            node.classList.remove('visible');
                        }
                    });
                }
            }
        });
    }, 200);
    
    window.addEventListener('resize', drawPath);
}

initSnakeTimeline();

// Projects Slider Logic
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('projects-track');
    if (!track) return;
    const prevBtn = document.getElementById('proj-prev');
    const nextBtn = document.getElementById('proj-next');
    const cards = Array.from(track.querySelectorAll('.project-card'));

    let currentIndex = 0;
    let autoSlideInterval;

    function updateSlider() {
        const isMobile = window.innerWidth <= 1200;
        const cardsPerView = isMobile ? 1 : 2;
        const maxIndex = cards.length - cardsPerView;
        
        if (currentIndex > maxIndex) currentIndex = 0;
        if (currentIndex < 0) currentIndex = maxIndex;
        
        const cardWidth = cards[0].offsetWidth;
        const gap = 32; // 2rem
        const moveDistance = (cardWidth + gap) * currentIndex;
        
        track.style.transform = `translateX(-${moveDistance}px)`;
    }

    function nextSlide() {
        currentIndex++;
        updateSlider();
        resetAutoSlide();
    }

    function prevSlide() {
        currentIndex--;
        updateSlider();
        resetAutoSlide();
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            currentIndex++;
            updateSlider();
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }
    
    window.addEventListener('resize', updateSlider);
    
    // Initialize after a tiny timeout to ensure layout is done
    setTimeout(() => {
        updateSlider();
        startAutoSlide();
    }, 100);
});
