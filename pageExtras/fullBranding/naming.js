// All process item
const items = document.querySelectorAll('.process__item');

items.forEach((el) => {
    // Next element of item
    const nextElement = el.querySelector('.process__item__wrapper');

    // Add click event on element
    nextElement.addEventListener('click', () => {
        // Add or remove class
        el.classList.toggle('process__item--active');

        // Remove class on every element
        items.forEach(
            (parentEl) =>
                parentEl !== el &&
                parentEl.classList.remove('process__item--active')
        );
    });
});
