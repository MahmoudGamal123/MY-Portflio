'use strict';

// Cache DOM elements for better performance
const header = document.querySelector('header');
const navLinks = document.getElementById('links');
const menuIcon = document.querySelector('.menu-icon');
const closeMenu = document.querySelector('.close-menu');

// Debounce function to limit scroll event frequency
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle header scroll effect
function handleScroll() {
    if (window.scrollY >= 50) {
        header.classList.add('active');
    } else {
        header.classList.remove('active');
    }
}

// Optimized scroll listener with debounce
window.addEventListener('scroll', debounce(handleScroll, 10), { passive: true });

// Toggle navigation menu
function toggleNavMenu() {
    navLinks.classList.toggle('active');
}

// Add click event listeners to menu toggles
if (menuIcon) {
    menuIcon.addEventListener('click', toggleNavMenu);
}

if (closeMenu) {
    closeMenu.addEventListener('click', toggleNavMenu);
}

// Close mobile menu when clicking on a link
navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
        navLinks.classList.remove('active');
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});