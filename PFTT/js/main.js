// Mobile Navigation
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li');

burger.addEventListener('click', () => {
    // Toggle Nav
    navLinks.classList.toggle('active');
    
    // Burger Animation
    burger.classList.toggle('toggle');
});

// Close mobile nav when clicking a link
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        burger.classList.remove('toggle');
    });
});

// Smooth scrolling for all links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Sticky navbar on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// Contact form submission
const contactForm = document.getElementById('message-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const message = document.getElementById('contact-message').value;
        
        // Here you would typically send the data to a server
        console.log({ name, email, message });
        
        // Show success message
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in, .slide-up');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.2;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Add animation classes to elements
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in');
    });
    
    // Animate on scroll
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load
});

// Package selection functionality (for plan.html)
const packageSelect = document.getElementById('tour-package');
if (packageSelect) {
    packageSelect.addEventListener('change', function() {
        const selectedOption = this.options[this.selectedIndex];
        const packageName = selectedOption.text.split(' (')[0];
        const packagePrice = selectedOption.getAttribute('data-price');
        
        // Show package details
        const packageDetails = document.getElementById('package-details');
        document.getElementById('package-name').textContent = packageName;
        document.getElementById('package-price').textContent = `৳${packagePrice}`;
        packageDetails.style.display = 'block';
        
        // Generate itinerary and inclusions (simplified for demo)
        const itineraryList = document.getElementById('itinerary-list');
        const inclusionsList = document.getElementById('inclusions-list');
        
        itineraryList.innerHTML = `
            <li>Day 1: Departure from Dhaka</li>
            <li>Day 2: Sightseeing and activities</li>
            <li>Day 3: More activities and return</li>
        `;
        
        inclusionsList.innerHTML = `
            <li>Transportation by AC bus</li>
            <li>Hotel accommodation</li>
            <li>Breakfast and dinner</li>
            <li>Tour guide</li>
        `;
        
        // Show seat selection
        document.getElementById('seat-selection').style.display = 'block';
        
        // Scroll to seat selection
        setTimeout(() => {
            document.getElementById('seat-selection').scrollIntoView({ behavior: 'smooth' });
        }, 500);
    });
}