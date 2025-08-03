// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const tabButtons = document.querySelectorAll('.tab-btn');
const supplyItems = document.querySelectorAll('.supply-items');
const orderModal = document.getElementById('orderModal');
const serviceModal = document.getElementById('serviceModal');
const staffingModal = document.getElementById('staffingModal');
const closeButtons = document.querySelectorAll('.close');

// Mobile Navigation
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Supply category tabs
tabButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons and items
        tabButtons.forEach(btn => btn.classList.remove('active'));
        supplyItems.forEach(item => item.classList.remove('active'));
        
        // Add active class to clicked button
        button.classList.add('active');
        
        // Show corresponding supply items
        const category = button.getAttribute('data-category');
        const targetItems = document.getElementById(category);
        if (targetItems) {
            targetItems.classList.add('active');
        }
    });
});

// Scroll to section function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Modal functionality
function openOrderModal(itemName) {
    const orderItemInput = document.getElementById('orderItem');
    orderItemInput.value = itemName;
    orderModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function openServiceModal(serviceName) {
    const modalContent = document.getElementById('serviceModalContent');
    
    let content = '';
    switch(serviceName) {
        case 'Passport Funding':
            content = `
                <h2>Passport Funding</h2>
                <div class="service-details">
                    <h3>Financial Assistance Program</h3>
                    <p>Our Passport Funding program provides financial support for eligible participants to access our services and supplies.</p>
                    
                    <h4>Eligibility Requirements:</h4>
                    <ul>
                        <li>Must be a registered participant</li>
                        <li>Income-based qualification</li>
                        <li>Demonstrated need for services</li>
                    </ul>
                    
                    <h4>Covered Services:</h4>
                    <ul>
                        <li>Supply orders and delivery</li>
                        <li>Respite care services</li>
                        <li>Recreational activities</li>
                        <li>Staffing support</li>
                    </ul>
                    
                    <h4>Cost Structure:</h4>
                    <p>Funding covers 80% of service costs for eligible participants. Contact us for a personalized assessment.</p>
                    
                    <button class="btn btn-primary" onclick="contactUs('Passport Funding')">Apply Now</button>
                </div>
            `;
            break;
        case 'Respite Care':
            content = `
                <h2>Respite Care Services</h2>
                <div class="service-details">
                    <h3>Temporary Relief for Caregivers</h3>
                    <p>Professional respite care services provide temporary relief for primary caregivers, allowing them to rest and recharge.</p>
                    
                    <h4>Service Options:</h4>
                    <ul>
                        <li>In-home respite care</li>
                        <li>Facility-based respite</li>
                        <li>Emergency respite services</li>
                        <li>Overnight care</li>
                    </ul>
                    
                    <h4>Our Caregivers:</h4>
                    <ul>
                        <li>Licensed and certified professionals</li>
                        <li>Background checked and insured</li>
                        <li>Experienced in various care needs</li>
                        <li>Available 24/7</li>
                    </ul>
                    
                    <h4>Costs:</h4>
                    <p>Rates start at $25/hour for basic care. Specialized care and overnight services may have different rates.</p>
                    
                    <button class="btn btn-primary" onclick="contactUs('Respite Care')">Schedule Care</button>
                </div>
            `;
            break;
        case 'Recreational Activities':
            content = `
                <h2>Recreational Activities</h2>
                <div class="service-details">
                    <h3>Engaging Programs for Personal Development</h3>
                    <p>Our recreational activities promote social interaction, skill development, and personal growth in a supportive environment.</p>
                    
                    <h4>Activity Categories:</h4>
                    <ul>
                        <li>Arts and crafts workshops</li>
                        <li>Music and movement classes</li>
                        <li>Outdoor recreation and nature walks</li>
                        <li>Social events and gatherings</li>
                        <li>Educational programs</li>
                        <li>Fitness and wellness activities</li>
                    </ul>
                    
                    <h4>Program Benefits:</h4>
                    <ul>
                        <li>Improved social skills</li>
                        <li>Enhanced physical fitness</li>
                        <li>Creative expression opportunities</li>
                        <li>Community building</li>
                        <li>Personal confidence building</li>
                    </ul>
                    
                    <h4>Costs:</h4>
                    <p>Individual activities: $15-30 per session<br>
                    Monthly program packages: $150-300<br>
                    Special events: $25-50 per event</p>
                    
                    <button class="btn btn-primary" onclick="contactUs('Recreational Activities')">Join Activities</button>
                </div>
            `;
            break;
    }
    
    modalContent.innerHTML = content;
    serviceModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function openStaffingModal() {
    staffingModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modals
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        orderModal.style.display = 'none';
        serviceModal.style.display = 'none';
        staffingModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        orderModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === serviceModal) {
        serviceModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    if (e.target === staffingModal) {
        staffingModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Form submissions
document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const orderData = {
        item: formData.get('orderItem'),
        requester: formData.get('requesterName'),
        location: formData.get('dropOffLocation'),
        date: formData.get('dropOffDate'),
        time: formData.get('dropOffTime'),
        quantity: formData.get('quantity'),
        instructions: formData.get('specialInstructions')
    };
    
    // Simulate order submission
    showNotification('Order submitted successfully! We will contact you to confirm details.', 'success');
    this.reset();
    orderModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

document.getElementById('jobApplication').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const applicationData = {
        name: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        position: formData.get('position'),
        resume: formData.get('resume'),
        coverLetter: formData.get('coverLetter')
    };
    
    // Simulate application submission
    showNotification('Application submitted successfully! We will review and contact you within 5 business days.', 'success');
    this.reset();
});

document.getElementById('staffingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const staffingData = {
        agency: formData.get('agencyName'),
        contact: formData.get('contactPerson'),
        email: formData.get('agencyEmail'),
        staffType: formData.get('staffType'),
        startDate: formData.get('startDate'),
        duration: formData.get('duration'),
        requirements: formData.get('requirements')
    };
    
    // Simulate staffing request submission
    showNotification('Staffing request submitted! Our team will contact you within 24 hours.', 'success');
    this.reset();
    staffingModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Contact form
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    const contactData = {
        name: formData.get('contactName'),
        email: formData.get('contactEmail'),
        message: formData.get('contactMessage')
    };
    
    // Simulate contact form submission
    showNotification('Message sent successfully! We will respond within 24 hours.', 'success');
    this.reset();
});

// Contact us function for service modals
function contactUs(service) {
    serviceModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    scrollToSection('contact');
    showNotification(`Thank you for your interest in ${service}! Please fill out the contact form below.`, 'info');
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        z-index: 3000;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.supply-item, .service-card, .stat-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    console.log('AIZED website loaded successfully!');
    
    // Set minimum date for date inputs to today
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.min = today;
    });
    
    // Set minimum time for time inputs
    const timeInputs = document.querySelectorAll('input[type="time"]');
    timeInputs.forEach(input => {
        const now = new Date();
        const currentTime = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
        input.min = currentTime;
    });
});
