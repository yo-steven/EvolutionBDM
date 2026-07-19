////////////
// Navbar 

// Scroll Effect
const navbar = document.querySelector('.navbar');
const navbarLogo = document.querySelector('.navbar-logo');

window.addEventListener('scroll', (e) => {

  if (window.scrollY > 0) {
    navbar.classList.add("active");
    navbarLogo.src = "/img/logo.svg"
  }
  else {
    navbar.classList.remove("active");
    navbarLogo.src = "/img/logo.svg"
  }
});



// Display Page On
const currentPath = window.location.pathname;
document.querySelectorAll(".navbar a").forEach((e) => {
  if (e.getAttribute('href') === currentPath) {
    e.classList.add("opened");

    // e.closest(".navItem").classList.add("opened");

  }
})

////////////////
// Mobile Navbar
////////////////
let mobileNavItems = document.querySelectorAll(".navbar .mobileNav .navItem");

mobileNavItems.forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("active");
  });
})


// ///////////////
// Particles Cool

const cnv = document.getElementById('particlesCnv');
const ctx = cnv.getContext('2d');

cnv.width = window.innerWidth;
cnv.height = window.innerHeight;
window.addEventListener('resize', function() {
  cnv.width = window.innerWidth;
  cnv.height = window.innerHeight;
});


const particles = [];
const particleColor = '#F57C20';

// Particle class to handle individual particle properties
class Particle {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = Math.random() * 5 + 2;
    this.speedX = Math.random() * 3 - 1.5;
    this.speedY = Math.random() * 3 - 1.5;
    this.rotateSpeed = (Math.random() * 20 - 10) * (Math.PI / 180);
    this.rotated = 0;
    this.life = 0;
    this.maxLife = 50;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.rotated += this.rotateSpeed;
    this.life++;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x - this.size, this.y - this.size);
    ctx.rotate(this.rotated);

    ctx.globalAlpha = Math.max(0, 1 - (this.life / this.maxLife));
    ctx.fillStyle = particleColor;
    ctx.beginPath();
    ctx.fillRect(0, 0, this.size, this.size);
    ctx.closePath();

    ctx.restore();
  }
}

// Create new particles at the mouse position
function createParticles(x, y, amount) {
  for (let i = 0; i < amount; i++) {
    particles.push(new Particle(x, y));
  }
}
// Remove old particles after they live for 0.5 seconds (30 frames at 60fps)
function removeOldParticles() {
  particles.forEach((particle, index) => {
    if (particle.life > particle.maxLife) {
      particles.splice(index, 1);
    }
  });
}
// Main animation loop
function animateParticles() {
  ctx.clearRect(0, 0, cnv.width, cnv.height);

  particles.forEach(particle => {
    particle.update();
    particle.draw();
  });

  removeOldParticles();
  requestAnimationFrame(animateParticles);
}


let lastExecutionTime = 0;
// Handle mouse move event
let lastMouseX = 0;
let lastMouseY = 0;

window.addEventListener('mousemove', (event) => {
  const currentTime = new Date().getTime();
  const mouseX = event.x;
  const mouseY = event.y;

  const distanceMoved = Math.sqrt((mouseX - lastMouseX) ** 2 + (mouseY - lastMouseY) ** 2);

  // Check if the time cooldown has passed and the mouse has moved at least 20px
    if (currentTime - lastExecutionTime > 50 && distanceMoved > 50) {
    createParticles(mouseX, mouseY, 1);

    lastExecutionTime = currentTime;
    lastMouseX = mouseX;
    lastMouseY = mouseY;
  }
});

function handleClick(event) {
  let mouseX, mouseY;

  if (event.type === 'click') {
    mouseX = event.clientX;
    mouseY = event.clientY;
  } else if (event.type === 'touchstart') {
    mouseX = event.touches[0].clientX;
    mouseY = event.touches[0].clientY;
  }

  createParticles(mouseX, mouseY, 4);
}

window.addEventListener('click', handleClick);
window.addEventListener('touchstart', handleClick);

// Start animation
animateParticles();




//////////////////
// Chatbot UI
//////////////////
const chatbotToggle = document.querySelector(".chatbotBtn");
const chatbotMobileCloseBtn = document.querySelector(".botCloseBtn");
const chatbotUI = document.querySelector(".chatbot");
// Opening and Closing of Chatbot
chatbotToggle.addEventListener("click", () => {
  chatbotUI.classList.toggle("active");
});
// Mobile Close Button
chatbotMobileCloseBtn.addEventListener("click", () => {
  chatbotUI.classList.remove("active");

});
// Chatbox Functionality
const chatbox = document.querySelector(".chatbox");
const chatInput = document.querySelector(".chatInput textarea");
const chatSendBtn = document.querySelector(".chatSendBtn");
let userMessage;
// Create Chat Bubble
const createChatMessage = (message, className) => {
  const chatLi = document.createElement("li");
  chatLi.classList.add("chat", className);
  let chatContent = className === "outgoing" ? `<p></p>` : `<i class="fa-solid fa-robot"></i><p></p>`;
  chatLi.innerHTML = chatContent;
  // Avoid User inputting HTML tags
  className === "outgoing" ? chatLi.querySelector("p").textContent = message : typewriteTextChatBot(message, chatLi.querySelector("p"), 25, 20);
  return chatLi;
};

let textTypewriters = [];

function typewriteTextChatBot(text, element, speed, deaccelerateSpeed) {
  const textSpan = element;
  textSpan.textContent = "";
  for (let i = 0; i < text.length; i++) {
    const timeout = setTimeout(() => {
      textSpan.textContent += text[i];
    }, (i * speed) + deaccelerateSpeed);
    textTypewriters.push(timeout);
  }
  if (deaccelerateSpeed > 0) {
    deaccelerateSpeed -= 1;
  }
}


const chatHandler = async () => {
  userMessage = chatInput.value.trim();
  if (!userMessage) return;
  ////////////////////
  // Create User Message in Chatbox
  chatbox.appendChild(createChatMessage(userMessage, "outgoing"));
  
  // Clear the input
  chatInput.value = "";

  ////////////////////
  // Send User Message
  let data;
  try {
    const response = await fetch('/webhook', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ message: userMessage })
    });
    if (!response.ok) {
      throw new Error(`Server error: ${response.status}`);
    }
    data = await response.json();
  } catch (error) {
    console.error('Error communicating with webhook:', error);
    data = { response: "It seems you've been cut off. Please reach us directly.", buttons: [{ title: "Contact Us Directly", payload: "/contact" }]};
  }
  
  // Display the bot response
  chatbox.appendChild(createChatMessage(data.response, "incoming"));

  // Scroll to bottom of Chatbox on overflow
  chatbox.scrollTo(0, chatbox.scrollHeight);

  // Display buttons if any
  document.querySelector('.chatbot .chatBtns').innerHTML = "";
  if (data.buttons) {
    data.buttons.forEach(button => {
      const buttonElement = document.createElement('button');
      buttonElement.textContent = button.title;
      buttonElement.classList.add("chatBtn")
      buttonElement.onclick = () => window.open(button.payload);
      document.querySelector('.chatbot .chatBtns').appendChild(buttonElement);
    });
  }
};
chatSendBtn.addEventListener("click", chatHandler);



///////////////
// Out of view detection
// Detect if mouse goes out of the page

// Initialize variables
let mouseLeftScreen = false;
let screenInitiateCD;

// Function to get the current attempt count from localStorage
function getAttemptCount() {
  return parseInt(localStorage.getItem('exitPopupAttempts') || '0');
}

// Function to increment the attempt count
function incrementAttemptCount() {
  const count = getAttemptCount() + 1;
  localStorage.setItem('exitPopupAttempts', count.toString());
  return count;
}

// Check if we should show the popup
function shouldShowPopup() {
  return getAttemptCount() < 2;
}

document.addEventListener('mouseleave', () => {
  if (!mouseLeftScreen && shouldShowPopup()) {
    screenInitiateCD = setTimeout(function() {
      document.querySelector('.onlineBookingExit').style.display = 'flex';
      mouseLeftScreen = true;
      incrementAttemptCount();
    }, 300);
  }
});

document.addEventListener('mouseover', () => {
  if (!mouseLeftScreen) {
    clearTimeout(screenInitiateCD);
  }
});

document.querySelector('.onlineBookingExit').addEventListener("click", () => {
  document.querySelector('.onlineBookingExit').style.display = 'none';
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  mouseLeftScreen = false;
});