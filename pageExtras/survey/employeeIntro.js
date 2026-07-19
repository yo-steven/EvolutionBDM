// Accordion functionality for services section
document.addEventListener('DOMContentLoaded', function () {
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const accordionButton = item.querySelector('.accordion-button');

        accordionButton.addEventListener('click', function () {
            // Close all other accordion items except the clicked one
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle the clicked accordion item
            item.classList.toggle('active');
        });
    });
});

// Initialize AOS library for scroll animations
AOS.init({
    duration: 1000, // Animation duration in milliseconds
    easing: 'ease-in-out', // Easing effect
    once: true // Animation happens only once per element
});

// Anime.js animation for scroll button arrow
anime({
    targets: '.scroll-arrow',
    translateY: [0, 10], // Move the arrow up and down
    direction: 'alternate', // Repeat back and forth
    loop: true, // Infinite loop
    easing: 'easeInOutSine' // Smooth easing
});