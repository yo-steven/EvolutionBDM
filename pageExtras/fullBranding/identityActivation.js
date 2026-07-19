document.querySelectorAll('.included-card').forEach(card => {
    const expandBtn = card.querySelector('.included-card-expand');
    const collapseBtn = card.querySelector('.included-card-collapse');

    expandBtn.addEventListener('click', () => {
        card.classList.add('active');
    });

    collapseBtn.addEventListener('click', () => {
        card.classList.remove('active');
    });

    card.addEventListener('mouseleave', () => {
        card.querySelector('.included-card-content').style.transform = 
            card.classList.contains('active') ? 'rotateY(180deg)' : '';
    });
});

// Decorator animations
const orbs = document.querySelector('.included-decorator-orbs');
document.addEventListener('mousemove', (e) => {
    const moveX = (e.clientX - window.innerWidth/2) / 50;
    const moveY = (e.clientY - window.innerHeight/2) / 50;
    orbs.style.transform = `translate(${moveX}px, ${moveY}px)`;
});




/////////////
/// Cta Section
/////////////


document.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
});

// Feature Icon Animation
document.querySelectorAll('.cta-feature').forEach(feature => {
    feature.addEventListener('mouseenter', () => {
        const icon = feature.querySelector('.cta-feature-icon');
        icon.style.transform = 'scale(1.1)';
    });

    feature.addEventListener('mouseleave', () => {
        const icon = feature.querySelector('.cta-feature-icon');
        icon.style.transform = 'scale(1)';
    });
});

// Floating Shapes Animation
const createFloatingShape = () => {
    const shape = document.createElement('div');
    shape.className = 'floating-shape';
    shape.style.left = Math.random() * 100 + '%';
    shape.style.top = Math.random() * 100 + '%';
    shape.style.animationDuration = (Math.random() * 10 + 10) + 's';
    shape.style.animationDelay = (Math.random() * 5) + 's';
    document.querySelector('.cta-floating-shapes').appendChild(shape);
};

for (let i = 0; i < 5; i++) {
    createFloatingShape();
}

// Star Rating Hover Effect
document.querySelectorAll('.cta-stars i').forEach(star => {
    star.addEventListener('mouseenter', () => {
        star.style.transform = 'scale(1.2) rotate(10deg)';
    });

    star.addEventListener('mouseleave', () => {
        star.style.transform = 'scale(1) rotate(0)';
    });
});