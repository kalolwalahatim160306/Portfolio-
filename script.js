document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       ALWAYS START AT HOME SECTION ON PAGE LOAD/REFRESH
       ========================================================================== */
    // Scroll to top immediately on page load
    window.scrollTo(0, 0);
    
    // Ensure we're at the home section
    if (window.location.hash) {
        // If there's a hash in URL, remove it and go to home
        history.replaceState(null, null, window.location.pathname);
    }
    
    // Scroll to home section smoothly after a brief delay
    setTimeout(() => {
        const homeSection = document.querySelector('#home');
        if (homeSection) {
            homeSection.scrollIntoView({ behavior: 'instant', block: 'start' });
        }
    }, 100);

    /* ==========================================================================
       CUSTOM CURSOR
       ========================================================================== */
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');
    
    let mouseX = 0, mouseY = 0;
    let posX = 0, posY = 0;
    let isCursorMoving = false;

    // Track mouse coordinates
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor elements on first move
        if (!isCursorMoving) {
            cursor.style.opacity = '1';
            follower.style.opacity = '1';
            isCursorMoving = true;
        }

        // Inner dot follows mouse instantly
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        follower.style.opacity = '0';
        isCursorMoving = false;
    });

    // Smooth cursor follower animation loop
    function animateCursorFollower() {
        posX += (mouseX - posX) * 0.15;
        posY += (mouseY - posY) * 0.15;
        
        follower.style.left = `${posX}px`;
        follower.style.top = `${posY}px`;
        
        requestAnimationFrame(animateCursorFollower);
    }
    animateCursorFollower();

    // Hover state over interactive items
    const interactiveElements = document.querySelectorAll('a, button, .showcase-item, .social-pill, .portrait-overlay-container');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering-interactive');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering-interactive');
        });
    });

    // Dark/Light cursor state adapter based on sections
    const darkSections = document.querySelectorAll('.dark-theme-section');
    darkSections.forEach(section => {
        section.addEventListener('mouseenter', () => {
            document.body.classList.add('dark-hover');
        });
        section.addEventListener('mouseleave', () => {
            document.body.classList.remove('dark-hover');
        });
    });


    /* ==========================================================================
       MOBILE NAVIGATION OVERLAY
       ========================================================================== */
    const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMobileMenu() {
        mobileNavToggle.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden');
    }

    mobileNavToggle.addEventListener('click', toggleMobileMenu);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenuOverlay.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });


    /* ==========================================================================
       MAGNETIC BUTTONS EFFECT
       ========================================================================== */
    const magneticButtons = document.querySelectorAll('.btn-magnetic');
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Move container
            btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
            
            // Move internal text/icon slightly less to create depth
            const innerText = btn.querySelector('span');
            const innerSvg = btn.querySelector('svg');
            
            if (innerText) {
                innerText.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
                innerText.style.display = 'inline-block';
                innerText.style.transition = 'none';
            }
            if (innerSvg) {
                innerSvg.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
                innerSvg.style.transition = 'none';
            }
        });

        btn.addEventListener('mouseleave', () => {
            // Reset position
            btn.style.transform = 'translate(0px, 0px)';
            
            const innerText = btn.querySelector('span');
            const innerSvg = btn.querySelector('svg');
            
            if (innerText) {
                innerText.style.transform = 'translate(0px, 0px)';
                innerText.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            }
            if (innerSvg) {
                innerSvg.style.transform = 'translate(0px, 0px)';
                innerSvg.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
            }
        });
    });





    /* ==========================================================================
       SCROLL REVEALS & INTERSECTION OBSERVER
       ========================================================================== */
    const revealTextElements = document.querySelectorAll('.reveal-text');
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealTextElements.forEach(el => revealObserver.observe(el));
    animateElements.forEach(el => revealObserver.observe(el));


    /* ==========================================================================
       SKILL PROGRESS BARS TRIGGER ON SCROLL
       ========================================================================== */
    const skillBars = document.querySelectorAll('.skill-bar-inner');
    const skillsSection = document.querySelector('#skills');

    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-width');
                    bar.style.width = targetWidth;
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }


    /* ==========================================================================
       NAVBAR LINK ACTIVE HIGHLIGHT ON SCROLL
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const activeNavObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.25,
        rootMargin: '-20% 0px -60% 0px'
    });

    sections.forEach(sec => activeNavObserver.observe(sec));


    /* ==========================================================================
       GSAP ADVANCED HERO ANIMATIONS
       ========================================================================== */
    if (typeof gsap !== 'undefined') {

        // Master Timeline for Preloader and Hero Reveal
        const masterTl = gsap.timeline();
        
        // Initialize SplashCursor on the loading page
        if (window.initSplashCursor) {
            window.destroySplashCursor = window.initSplashCursor();
        }

        // Icon Hole Animation
        const icons = [
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
            "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"
        ];
        
        const iconEl = document.getElementById('falling-skill-icon');
        const iconTl = gsap.timeline({ repeat: -1 });

        if (iconEl) {
            icons.forEach(src => {
                iconTl.call(() => {
                    iconEl.src = src;
                })
                .fromTo(iconEl, 
                    { bottom: -50, scale: 0.5, rotation: -30 }, 
                    { bottom: 60, scale: 1.2, rotation: 0, duration: 0.4, ease: "power2.out" }
                )
                .to(iconEl, { bottom: 55, duration: 0.15, ease: "power1.inOut" })
                .to(iconEl, { bottom: -50, scale: 0.5, rotation: 30, duration: 0.35, ease: "power2.in" });
            });
        }

        // 1. Loading Bar and Percentage Text (5 seconds)
        const progressObj = { value: 0 };
        
        masterTl.to(progressObj, {
            value: 100,
            duration: 5,
            ease: "power2.inOut",
            onUpdate: function() {
                // Update the text and the bar width based on GSAP's progress
                document.getElementById('loading-percentage').innerText = Math.round(progressObj.value);
                document.querySelector('.loading-bar').style.width = progressObj.value + "%";
            }
        })
        // 2. Preloader Slides Up
        .to('#preloader', {
            y: '-100%',
            duration: 1,
            ease: 'power4.inOut',
            onComplete: () => {
                const el = document.getElementById('preloader');
                if(el) el.style.display = 'none';
                if(iconTl) iconTl.kill();
                if(window.destroySplashCursor) {
                    window.destroySplashCursor();
                    window.destroySplashCursor = null;
                }
            }
        }, "+=0.2")
        // 3. Hero background text reveal
        .fromTo('.hero-bg-row', 
            { y: 80, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power4.out' },
            "-=0.5" // Start slightly before preloader finishes sliding up
        )
        // 4. Portrait zoom and slide in
        .fromTo('.portrait-overlay-container',
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.4, ease: 'power4.out' },
            "-=0.8"
        )
        // 5. Left text contents reveal
        .fromTo('.hero-left > *',
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' },
            "-=1"
        )
        // 6. Social pills reveal
        .fromTo('.social-pill',
            { x: 30, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
            "-=0.6"
        );
        
        // Scroll Indicator reveal
        gsap.fromTo('.hero-scroll-indicator',
            { opacity: 0, y: -10 },
            { opacity: 0.7, y: 0, duration: 1, ease: 'power3.out', delay: 1.8 }
        );

        // Skills Icons Scrub Animation
        const skillIcons = document.querySelectorAll('.skill-icon-item');
        if (skillIcons.length > 0) {
            skillIcons.forEach((icon, i) => {
                const corner = icon.getAttribute('data-corner');
                let startX = 0, startY = 0;
                
                if (corner === 'top-left') { startX = -300; startY = -300; }
                else if (corner === 'top-right') { startX = 300; startY = -300; }
                else if (corner === 'bottom-left') { startX = -300; startY = 300; }
                else if (corner === 'bottom-right') { startX = 300; startY = 300; }

                gsap.fromTo(icon, 
                    { 
                        x: startX, 
                        y: startY, 
                        rotation: i % 2 === 0 ? -90 : 90, 
                        scale: 0.5, 
                        opacity: 0 
                    },
                    {
                        x: 0,
                        y: 0,
                        rotation: 0,
                        scale: 1,
                        opacity: 1,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: ".animated-skills-container",
                            start: "top 90%", // Start animating when the container enters the viewport
                            end: "top 40%",   // Finish animating when it reaches a bit above center
                            scrub: 1,         // Smooth scrubbing
                        }
                    }
                );
                
                // Add floating animation class dynamically after scroll completes
                ScrollTrigger.create({
                    trigger: ".animated-skills-container",
                    start: "top 40%",
                    onEnter: () => icon.style.animation = `floatIcon ${2.5 + (i % 3)}s ease-in-out infinite alternate`,
                    onLeaveBack: () => icon.style.animation = 'none'
                });
            });
        }
    }

});
