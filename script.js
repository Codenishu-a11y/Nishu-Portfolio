

// ==========================================
// NISHU PATIL - PORTFOLIO JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. INTRO ANIMATION
    // ======================================

    const introScreen = document.getElementById("introScreen");
    const siteContent = document.getElementById("siteContent");
    const skipPortfolioIntro = document.getElementById("skipPortfolioIntro");
    let introFinished = false;

    function finishIntro() {
        if (introFinished) return;
        introFinished = true;

        if (introScreen) {
            introScreen.classList.add("hide");
        }

        if (siteContent) {
            siteContent.classList.add("show");
        }

        document.body.style.overflow = "";
        window.dispatchEvent(new CustomEvent("ai-presenter-ready"));
    }

    document.body.style.overflow = "hidden";

    const introTimer = setTimeout(finishIntro, 2400);

    if (skipPortfolioIntro) {
        skipPortfolioIntro.addEventListener("click", () => {
            clearTimeout(introTimer);
            finishIntro();
        });
    }


    // ======================================
    // 2. SCROLL REVEAL ANIMATION
    // ======================================

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });


    // ======================================
    // 3. NAVBAR ACTIVE LINK
    // ======================================

    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".navbar nav a");

    const navObserver = new IntersectionObserver((entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                navLinks.forEach((link) => {

                    link.classList.remove("active-link");

                    if (link.getAttribute("href") === "#" + entry.target.id) {
                        link.classList.add("active-link");
                    }

                });

            }

        });

    }, {
        threshold: 0.4
    });

    sections.forEach((section) => {
        navObserver.observe(section);
    });


    // ======================================
    // 4. CELESTIAL SPARKLE MOTION
    // ======================================

    const sparkles = document.querySelectorAll(".sparkle-star");

    sparkles.forEach((star, index) => {

        star.style.animationDelay = `${index * 0.7}s`;

    });


    // ======================================
    // 5. PROFILE PHOTO LOAD EFFECT
    // ======================================

    const profilePhoto = document.querySelector(".profile-photo");

    if (profilePhoto) {

        profilePhoto.addEventListener("load", () => {
            profilePhoto.classList.add("photo-loaded");
        });

        if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
            profilePhoto.classList.add("photo-loaded");
        }

        profilePhoto.addEventListener("error", () => {
            console.warn("Profile photo could not be loaded. Check images/profile.png");
        });

    }


    // ======================================
    // 6. SMOOTH NAVIGATION
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ======================================
    // 7. DOWNLOAD CV FEEDBACK & AI TRIGGERS
    // ======================================

    const downloadCvBtn = document.getElementById("downloadCvBtn");
    const previewCvBtn = document.getElementById("previewCvBtn");
    const cvFeedback = document.getElementById("cvFeedback");

    if (downloadCvBtn && cvFeedback) {
        downloadCvBtn.addEventListener("click", () => {
            cvFeedback.textContent = "Downloading Nishu_Patil_Resume.pdf…";
            setTimeout(() => {
                cvFeedback.textContent = "";
            }, 4000);
        });
    }

    if (previewCvBtn && cvFeedback) {
        previewCvBtn.addEventListener("click", () => {
            cvFeedback.textContent = "Opening resume preview in a new tab…";
            setTimeout(() => {
                cvFeedback.textContent = "";
            }, 3500);
        });
    }

    document.querySelectorAll("[data-ai-explain]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const topic = btn.getAttribute("data-ai-explain");
            window.dispatchEvent(new CustomEvent("ai-presenter-explain", {
                detail: { topic }
            }));
        });
    });

    const contactFeedback = document.getElementById("contactFeedback");
    document.querySelectorAll(".copy-contact-btn").forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.getAttribute("data-copy");
            if (!value) return;
            try {
                await navigator.clipboard.writeText(value);
                if (contactFeedback) {
                    contactFeedback.textContent = `Copied ${value} to clipboard.`;
                    setTimeout(() => {
                        contactFeedback.textContent = "";
                    }, 3000);
                }
            } catch (err) {
                if (contactFeedback) {
                    contactFeedback.textContent = `Contact: ${value}`;
                }
            }
        });
    });


    // ======================================
    // 8. FOOTER CURRENT YEAR
    // ======================================

    const footerText = document.querySelector("footer span:first-child");

    if (footerText) {
        footerText.textContent = `© ${new Date().getFullYear()} Nishu Patil`;
    }


    // ======================================
    // 8. CONSOLE MESSAGE
    // ======================================

    console.log("Nishu Patil Portfolio Loaded Successfully!");

});
