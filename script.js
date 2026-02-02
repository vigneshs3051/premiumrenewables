document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Header
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 5. Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-menu li');

    hamburger.addEventListener('click', () => {
        // Toggle the slide-in menu
        navMenu.classList.toggle('active');
        
        // Toggle the 'X' icon animation
        hamburger.classList.toggle('toggle');
    });

    // Close menu when a link is clicked (UX Best Practice)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('toggle');
        });
    });

    // 2. Scroll Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        root: null,
        threshold: 0.15 // Trigger when 15% visible
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. FAQ Accordion
    const accordions = document.querySelectorAll('.accordion-item');

    accordions.forEach(acc => {
        const header = acc.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close others (optional)
            accordions.forEach(item => {
                if (item !== acc) {
                    item.classList.remove('active');
                    item.querySelector('.accordion-body').style.maxHeight = null;
                }
            });

            // Toggle current
            acc.classList.toggle('active');
            const body = acc.querySelector('.accordion-body');
            if (acc.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + "px";
            } else {
                body.style.maxHeight = null;
            }
        });
    });

    // 4. Form Submission & Pop-up Modal
    const form = document.getElementById('leadForm');
    const modal = document.getElementById('successModal');
    const closeModal = document.querySelector('.close-modal');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate form processing
        modal.style.display = 'flex';
        form.reset();
    });

    // Close Modal Logic
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            modal.style.display = 'none';
        }
    });
});

function redirectWhatsApp() {
    const phoneNumber = "916363544912"; // WhatsApp number with country code
    const message = "Hello Premium Renewables, I am interested in solar installation. Please contact me.";

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
}

