window.addEventListener('load', function() {
  // Short delay to ensure any post-load scripts have run
  setTimeout(function() {
    window.scrollTo(0, 0);
  }, 100);
});

// Fallback in case 'load' event doesn't fire
document.addEventListener('DOMContentLoaded', function() {
  if (document.readyState === 'complete') {
      initScrollBehavior();
  } else {
      window.addEventListener('load', function() {
        window.scrollTo(0, 0);
      });
  }
});

// Reset scroll before unload
window.addEventListener('beforeunload', function() {
  window.scrollTo(0, 0);
});


// ///////////////
// Intro Scroll and Screen detections
window.addEventListener('DOMContentLoaded', function() {
   const images = document.querySelectorAll('.intro .imgContainer img');
   if (window.innerWidth > 1000) {
     images.forEach(image => {
        image.src = '/home/img/introBG.webp'
        image.style.opacity = 1;
     });
   }
  else {
    images.forEach(image => {
        image.style.opacity = 1;
     });
  }
});

const imgContainer = document.querySelector('.imgContainer');

window.addEventListener('scroll', function() {
  if (document.documentElement.scrollTop + window.innerHeight > document.querySelector('.intro').clientHeight) {
    imgContainer.style.position = 'absolute';
    imgContainer.style.alignItems = 'flex-end';
  }
  else {
    imgContainer.style.position = 'fixed';
    imgContainer.style.alignItems = 'flex-end';
  }
});




// Generate particles
const featuresParticlesContainer = document.querySelector('.evolution-features-particles');
for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'evolution-features-particle';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 4 + 's';
    featuresParticlesContainer.appendChild(particle);
}

// Interactive glow effects
document.querySelectorAll('.evolution-features-service-card, .evolution-features-standalone-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / card.clientWidth) * 100;
        const y = ((e.clientY - rect.top) / card.clientHeight) * 100;

        card.querySelector('.evolution-features-glow').style.setProperty('--mouse-x', `${x}%`);
        card.querySelector('.evolution-features-glow').style.setProperty('--mouse-y', `${y}%`);

        if (card.querySelector('.evolution-features-progress-bar')) {
            card.querySelector('.evolution-features-progress-bar').style.width = x + '%';
        }
    });
});

// Energy rings generation
const generateEnergyRing = (delay = 0) => {
    setTimeout(() => {
        const energyField = document.querySelector('.evolution-features-energy');
        const ring = document.createElement('div');
        ring.className = 'evolution-features-energy-ring';
        energyField.appendChild(ring);
    }, delay);
};

// Generate the initial 5 energy rings with staggered delay
for (let i = 0; i < 5; i++) {
    generateEnergyRing(i * 1000); // i seconds delay for each ring
}




document.querySelectorAll('.evolution-standalone-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / card.clientWidth) * 100;
        const y = ((e.clientY - rect.top) / card.clientHeight) * 100;

        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);

        const rotateX = (y - 50) * 0.1;
        const rotateY = (x - 50) * 0.1;
        card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});




document.querySelectorAll('.evolution-clients-logo').forEach(logo => {
  logo.addEventListener('mousemove', (e) => {
      const rect = logo.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / logo.clientWidth) * 100;
      const y = ((e.clientY - rect.top) / logo.clientHeight) * 100;

      logo.style.setProperty('--mouse-x', `${x}%`);
      logo.style.setProperty('--mouse-y', `${y}%`);
  });
});

// Create more particles dynamically
// const particlesContainer = document.querySelector('.evolution-clients-particles');
// for (let i = 0; i < 20; i++) {
//   const particle = document.createElement('div');
//   particle.className = 'evolution-clients-particle';
//   particle.style.width = Math.random() * 10 + 5 + 'px';
//   particle.style.height = particle.style.width;
//   particle.style.top = Math.random() * 100 + '%';
//   particle.style.left = Math.random() * 100 + '%';
//   particle.style.animationDuration = Math.random() * 10 + 15 + 's';
//   particle.style.animationDelay = Math.random() * 5 + 's';
//   particlesContainer.appendChild(particle);
// }