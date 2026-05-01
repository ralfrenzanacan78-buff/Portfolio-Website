// ========== MOBILE MENU FUNCTIONALITY ==========
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeBtn = document.getElementById('closeBtn');
const overlay = document.getElementById('overlay');
const navLinks = document.querySelectorAll('.nav-link');

// Open Menu
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

// Close Menu Function
function closeMenu() {
    if (mobileMenu) mobileMenu.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

if (closeBtn) closeBtn.addEventListener('click', closeMenu);
if (overlay) overlay.addEventListener('click', closeMenu);

// Close menu kapag pinindot yung link
navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.background = 'white';
    }
});

// ========== SKILLS BAR ANIMATION ==========
const skillsConfig = {
    threshold: 0.5,
    rootMargin: '0px'
};

const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            const progressBars = entry.target.querySelectorAll('.skill-progress');
            progressBars.forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
        }
    });
}, skillsConfig);

const skillsSection = document.querySelector('.skills-grid');
if(skillsSection) skillsObserver.observe(skillsSection);

// ========== FORM SUBMISSION ==========
const contactForm = document.querySelector('.contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sending...';
        btn.disabled = true;
        
        setTimeout(() => {
            alert('✅ Message Sent Successfully!');
            this.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });
}

// ========== SCROLL ANIMATION FOR SECTIONS ==========
const sectionsConfig = {
    root: null,
    rootMargin: '0px',
    threshold: 0.2
};

const sectionsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, sectionsConfig);

// Hanapin lahat ng sections na may animation
const animatedSections = document.querySelectorAll('.fade-in-section, .fade-in-left, .fade-in-right, .zoom-in');
animatedSections.forEach(section => {
    sectionsObserver.observe(section);
});

// ========== AUTO UPDATE YEAR IN FOOTER ==========
document.getElementById('year').textContent = new Date().getFullYear();

// --- ABOUT PAGE ONLY SCRIPT ---

// Mobile Menu
const ralfabout_menuToggle = document.getElementById('ralfabout_menuToggle');
const ralfabout_navLinks = document.getElementById('ralfabout_navLinks');

ralfabout_menuToggle.addEventListener('click', function() {
    ralfabout_navLinks.classList.toggle('ralfabout_show');
});

// Close menu when link is clicked
ralfabout_navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        ralfabout_navLinks.classList.remove('ralfabout_show');
    });
});

// Simple page load animation
window.addEventListener('DOMContentLoaded', function() {
    const ralfabout_section = document.querySelector('.ralfabout_section');
    ralfabout_section.style.opacity = '0';
    setTimeout(() => {
        ralfabout_section.style.transition = 'opacity 0.7s ease';
        ralfabout_section.style.opacity = '1';
    }, 100);
});

// --- CONTACT PAGE ONLY SCRIPT ---

// Mobile Navigation Toggle
const ralfcontact_menuToggle = document.getElementById('ralfcontact_menuToggle');
const ralfcontact_navLinks = document.getElementById('ralfcontact_navLinks');

ralfcontact_menuToggle.addEventListener('click', function() {
    ralfcontact_navLinks.classList.toggle('ralfcontact_show');
});

// Close menu when link is clicked
ralfcontact_navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        ralfcontact_navLinks.classList.remove('ralfcontact_show');
    });
});

// Simple form animation and effect
window.addEventListener('DOMContentLoaded', function() {
    // Fade in effect
    const contactSection = document.querySelector('.ralfcontact_section');
    contactSection.style.opacity = '0';
    setTimeout(() => {
        contactSection.style.transition = 'opacity 0.7s ease';
        contactSection.style.opacity = '1';
    }, 100);

    // Form submission handling (pwedeng palitan ng aktuwal na proseso)
    const contactForm = document.querySelector('.ralfcontact_form');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Salamat sa iyong mensahe! Makikipag-ugnayan ako sa iyo sa lalong madaling panahon.');
        contactForm.reset();
    });
});

// --- GALLERY PAGE ONLY SCRIPT ---

// Mobile Navigation Toggle
const ralfgallery_menuToggle = document.getElementById('ralfgallery_menuToggle');
const ralfgallery_navLinks = document.getElementById('ralfgallery_navLinks');

ralfgallery_menuToggle.addEventListener('click', function() {
    ralfgallery_navLinks.classList.toggle('ralfgallery_show');
});

// Close menu when link is clicked
ralfgallery_navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        ralfgallery_navLinks.classList.remove('ralfgallery_show');
    });
});

// Gallery Filter Functionality
const filterButtons = document.querySelectorAll('.ralfgallery_filter_btn');
const galleryItems = document.querySelectorAll('.ralfgallery_item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('ralfgallery_active_filter'));
        // Add active class to clicked button
        button.classList.add('ralfgallery_active_filter');

        const filterValue = button.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Simple page load animation
window.addEventListener('DOMContentLoaded', function() {
    const gallerySection = document.querySelector('.ralfgallery_section');
    gallerySection.style.opacity = '0';
    setTimeout(() => {
        gallerySection.style.transition = 'opacity 0.7s ease';
        gallerySection.style.opacity = '1';
    }, 100);
});

// --- PROJECTS PAGE ONLY SCRIPT ---

// Mobile Navigation Toggle
const ralfproject_menuToggle = document.getElementById('ralfproject_menuToggle');
const ralfproject_navLinks = document.getElementById('ralfproject_navLinks');

ralfproject_menuToggle.addEventListener('click', function() {
    ralfproject_navLinks.classList.toggle('ralfproject_show');
});

// Close menu when link is clicked
ralfproject_navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
        ralfproject_navLinks.classList.remove('ralfproject_show');
    });
});

// Simple animation kapag binuksan ang pahina
window.addEventListener('DOMContentLoaded', function() {
    const projectSection = document.querySelector('.ralfproject_section');
    projectSection.style.opacity = '0';
    setTimeout(() => {
        projectSection.style.transition = 'opacity 0.7s ease';
        projectSection.style.opacity = '1';
    }, 100);
});

// ==============================================
// JAVASCRIPT PARA SA SKILLS PAGE LANG
// ==============================================
document.addEventListener('DOMContentLoaded', function() {

    // Animation para sa progress bar
    const skillBars = document.querySelectorAll('.ralfdev-skills-progress-fill');
    
    skillBars.forEach(bar => {
        const percentage = bar.getAttribute('data-value');
        setTimeout(() => {
            bar.style.width = percentage + '%';
        }, 300);
    });

    // Magandang effect kapag idinikit ang mouse sa card
    const skillCards = document.querySelectorAll('.ralfdev-skills-card');
    
    skillCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const pos = card.getBoundingClientRect();
            const x = e.clientX - pos.left;
            const y = e.clientY - pos.top;

            const xRotate = ((x / pos.width) - 0.5) * 8;
            const yRotate = ((y / pos.height) - 0.5) * -8;

            card.style.transform = `perspective(1000px) rotateY(${xRotate}deg) rotateX(${yRotate}deg) translateY(-12px)`;
        });

        card.addEventListener('mouseleave', function() {
            card.style.transform = `perspective(1000px) rotateY(0) rotateX(0) translateY(0)`;
        });
    });

});