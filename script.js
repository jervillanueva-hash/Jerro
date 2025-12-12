// ============================================
// Construction Company Website - Main Script
// ============================================

// DOM Elements
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const ctaButton = document.querySelector('.cta-button');
const submitButton = document.querySelector('.submit-button');
const contactForm = document.querySelector('.contact-form');
const serviceCards = document.querySelectorAll('.service-card');
const projectCards = document.querySelectorAll('.project-card');

// ============================================
// 1. Smooth Navigation
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Remove active class from all links
        navLinks.forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        link.classList.add('active');
    });
});

// Change navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.backgroundColor = '#0f0f0f';
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = '#1a1a1a';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// ============================================
// 2. CTA Button - Scroll to Contact
// ============================================
if (ctaButton) {
    ctaButton.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
}

// ============================================
// 3. Contact Form Validation & Submission
// ============================================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form inputs
        const nameInput = contactForm.querySelector('input[type="text"]');
        const emailInput = contactForm.querySelector('input[type="email"]');
        const projectInput = contactForm.querySelectorAll('input[type="text"]')[1];
        const messageInput = contactForm.querySelector('textarea');

        // Validate inputs
        if (!validateForm(nameInput.value, emailInput.value, messageInput.value)) {
            showNotification('Please fill in all required fields correctly!', 'error');
            return;
        }

        // Simulate form submission
        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        setTimeout(() => {
            // Reset form
            contactForm.reset();
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';

            // Show success message
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        }, 1500);
    });
}

// Form validation function
function validateForm(name, email, message) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return name.trim() !== '' && emailRegex.test(email) && message.trim() !== '';
}

// ============================================
// 4. Notification System
// ============================================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        max-width: 400px;
    `;

    // Set background color based on type
    if (type === 'success') {
        notification.style.backgroundColor = '#27ae60';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#e74c3c';
    } else {
        notification.style.backgroundColor = '#3498db';
    }

    // Add animation
    const style = document.createElement('style');
    if (!document.querySelector('style[data-notification]')) {
        style.setAttribute('data-notification', 'true');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add to page
    document.body.appendChild(notification);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// ============================================
// 5. Intersection Observer for Animations
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe service cards
serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe project cards
projectCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ============================================
// 6. Service Cards - Click for More Info
// ============================================
serviceCards.forEach((card, index) => {
    card.style.cursor = 'pointer';
    
    card.addEventListener('click', () => {
        const services = [
            {
                title: 'Commercial Building',
                description: 'Expert construction for office spaces, retail centers, and commercial complexes with modern design and durability. We specialize in large-scale projects with innovative architectural solutions.'
            },
            {
                title: 'Residential Construction',
                description: 'Build your dream home with our experienced team. Custom designs tailored to your needs and budget. We focus on quality materials and superior craftsmanship for lasting results.'
            },
            {
                title: 'Renovation & Remodeling',
                description: 'Transform existing spaces with quality renovations. From kitchens to complete home makeovers, we bring new life to your property while maintaining its character.'
            },
            {
                title: 'Interior Design',
                description: 'Professional interior design services to create beautiful and functional spaces. Our designers work with you to achieve your vision while optimizing space and aesthetics.'
            },
            {
                title: 'Project Management',
                description: 'Comprehensive project management ensuring timely completion, quality control, and budget adherence. We handle all aspects so you can focus on your business.'
            },
            {
                title: 'Quality Assurance',
                description: 'Rigorous quality checks at every stage to ensure excellence and customer satisfaction. We maintain high standards throughout every project phase.'
            }
        ];

        const service = services[index];
        showServiceModal(service.title, service.description);
    });
});

// ============================================
// 7. Service Modal
// ============================================
function showServiceModal(title, description) {
    // Remove existing modal if any
    const existingModal = document.querySelector('.service-modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.className = 'service-modal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1001;
        animation: fadeIn 0.3s ease;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.className = 'service-modal';
    modal.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 8px;
        max-width: 500px;
        width: 90%;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.3s ease;
    `;

    modal.innerHTML = `
        <button class="close-modal" style="
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 28px;
            cursor: pointer;
            color: #666;
        ">&times;</button>
        <h2 style="color: #D4572A; margin-bottom: 20px; font-size: 28px;">${title}</h2>
        <p style="color: #666; line-height: 1.8; font-size: 16px;">${description}</p>
        <button class="modal-cta" style="
            width: 100%;
            padding: 15px;
            background-color: #D4572A;
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: bold;
            cursor: pointer;
            margin-top: 20px;
            transition: background-color 0.3s ease;
        ">Get More Information</button>
    `;

    // Add animation styles
    const style = document.createElement('style');
    if (!document.querySelector('style[data-modal]')) {
        style.setAttribute('data-modal', 'true');
        style.textContent = `
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            @keyframes slideUp {
                from {
                    transform: translateY(20px);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close modal
    const closeBtn = modal.querySelector('.close-modal');
    const ctaBtn = modal.querySelector('.modal-cta');

    closeBtn.addEventListener('click', () => {
        overlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => overlay.remove(), 300);
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => overlay.remove(), 300);
        }
    });

    ctaBtn.addEventListener('click', () => {
        const contactSection = document.getElementById('contact');
        contactSection.scrollIntoView({ behavior: 'smooth' });
        overlay.remove();
    });

    ctaBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#a84620';
    });

    ctaBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#D4572A';
    });
}

// ============================================
// 8. Scroll to Top Button
// ============================================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background-color: #D4572A;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    display: none;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
`;

document.body.appendChild(scrollTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

// Scroll to top on click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseenter', function() {
    this.style.backgroundColor = '#a84620';
    this.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseleave', function() {
    this.style.backgroundColor = '#D4572A';
    this.style.transform = 'scale(1)';
});

// ============================================
// 9. Project Cards - Expand Details
// ============================================
projectCards.forEach((card, index) => {
    card.style.cursor = 'pointer';

    card.addEventListener('click', () => {
        const projectTitle = card.querySelector('.project-info h3').textContent;
        const projectDescription = card.querySelector('.project-info p').textContent;
        const projectDate = card.querySelector('.project-date').textContent;

        showProjectModal(projectTitle, projectDescription, projectDate);
    });

    // Add subtle hover effect
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 15px 40px rgba(212, 87, 42, 0.25)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    });
});

// ============================================
// 10. Project Modal
// ============================================
function showProjectModal(title, description, date) {
    // Remove existing modal
    const existingModal = document.querySelector('.project-modal-overlay');
    if (existingModal) {
        existingModal.remove();
    }

    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.className = 'project-modal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1001;
        animation: fadeIn 0.3s ease;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.className = 'project-modal';
    modal.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 8px;
        max-width: 600px;
        width: 90%;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        animation: slideUp 0.3s ease;
    `;

    modal.innerHTML = `
        <button class="close-modal" style="
            position: absolute;
            top: 20px;
            right: 20px;
            background: none;
            border: none;
            font-size: 28px;
            cursor: pointer;
            color: #666;
        ">&times;</button>
        <div style="background: linear-gradient(135deg, #D4572A 0%, #8B3A1A 100%); height: 200px; border-radius: 8px; margin-bottom: 30px;"></div>
        <h2 style="color: #D4572A; margin-bottom: 15px; font-size: 28px;">${title}</h2>
        <p style="color: #666; line-height: 1.8; margin-bottom: 20px; font-size: 16px;">${description}</p>
        <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
            <p style="color: #666; margin: 0;"><strong>Completion Date:</strong> ${date}</p>
        </div>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <button class="quote-btn" style="
                padding: 15px;
                background-color: #D4572A;
                color: white;
                border: none;
                border-radius: 8px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                transition: background-color 0.3s ease;
            ">Request Quote</button>
            <button class="details-btn" style="
                padding: 15px;
                background-color: #f5f5f5;
                color: #D4572A;
                border: 2px solid #D4572A;
                border-radius: 8px;
                font-size: 16px;
                font-weight: bold;
                cursor: pointer;
                transition: all 0.3s ease;
            ">View Gallery</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close modal
    const closeBtn = modal.querySelector('.close-modal');
    const quoteBtn = modal.querySelector('.quote-btn');
    const detailsBtn = modal.querySelector('.details-btn');

    closeBtn.addEventListener('click', () => {
        overlay.remove();
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.remove();
        }
    });

    quoteBtn.addEventListener('click', () => {
        showNotification(`Quote request for "${title}" sent! We'll contact you shortly.`, 'success');
        overlay.remove();
    });

    detailsBtn.addEventListener('click', () => {
        showNotification(`Gallery for "${title}" coming soon!`, 'info');
    });

    // Button hover effects
    quoteBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#a84620';
    });

    quoteBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#D4572A';
    });

    detailsBtn.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#D4572A';
        this.style.color = 'white';
    });

    detailsBtn.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#f5f5f5';
        this.style.color = '#D4572A';
    });
}

// ============================================
// 11. Input Focus Effects
// ============================================
const inputs = document.querySelectorAll('input, textarea');

inputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#D4572A';
        this.style.boxShadow = '0 0 0 3px rgba(212, 87, 42, 0.1)';
    });

    input.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
        this.style.boxShadow = 'none';
    });
});

// ============================================
// 12. Mobile Menu Toggle (for future enhancement)
// ============================================
function addMobileMenuToggle() {
    const navMenu = document.querySelector('.nav-menu');
    const navContainer = document.querySelector('.nav-container');

    // Check if mobile
    if (window.innerWidth <= 768) {
        const toggleBtn = document.createElement('button');
        toggleBtn.innerHTML = '☰';
        toggleBtn.style.cssText = `
            display: none;
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
        `;
        
        navContainer.appendChild(toggleBtn);
    }
}

// ============================================
// 13. Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Construction Company Website Loaded Successfully!');
    console.log('All interactive features are active.');
});

// ============================================
// 14. Error Tracking
// ============================================
window.addEventListener('error', (event) => {
    console.error('Error:', event.error);
});
