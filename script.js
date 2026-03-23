// Navigation logic for screens
function nextScreen(screenNumber) {
    const currentActive = document.querySelector('.screen.active');
    
    // Fade out current screen
    currentActive.style.opacity = '0';
    currentActive.style.transform = 'translateY(-20px)';
    
    setTimeout(() => {
        currentActive.classList.remove('active');
        currentActive.style.display = 'none';
        
        // Show next screen
        const nextScreenElem = document.getElementById(`screen-${screenNumber}`);
        nextScreenElem.style.display = 'flex';
        
        // Timeout to allow display:flex to apply before adding active class for transition
        setTimeout(() => {
            nextScreenElem.classList.add('active');
        }, 50);
        
    }, 500); // Wait for transition to finish
}

// "No" button evade logic
const noBtn = document.getElementById('no-btn');
const proposalScreen = document.getElementById('screen-4');

function moveButton() {
    // Take the button out of the flexible container and append to body 
    // to prevent any CSS transform properties on parents from limiting its fixed positioning
    if (noBtn.parentElement !== document.body) {
        document.body.appendChild(noBtn);
    }

    // Keep it between 5% and 80% of window size so it never spills over
    const randomVW = Math.floor(Math.random() * 75) + 5;
    const randomVH = Math.floor(Math.random() * 75) + 5;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomVW + 'vw';
    noBtn.style.top = randomVH + 'vh';
    noBtn.style.transition = 'all 0.2s ease-out';
    noBtn.style.zIndex = '1000';
}

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
}); // For mobile devices

function sayYes() {
    // Hide the no button since they said yes!
    noBtn.style.display = 'none';
    
    // Trigger massive fireworks confetti
    var duration = 10 * 1000; // 10 seconds of fireworks!
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    function randomInRange(min, max) {
      return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
      var timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      var particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff7eb3', '#ff758c', '#ffffff', '#ffb6c1']
      }));
      confetti(Object.assign({}, defaults, { 
        particleCount, 
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff7eb3', '#ff758c', '#ffffff', '#ffb6c1']
      }));
      
      // Random middle bursts
      if (Math.random() > 0.6) {
          confetti(Object.assign({}, defaults, {
              particleCount: 30,
              origin: { x: randomInRange(0.4, 0.6), y: randomInRange(0.2, 0.4) },
              colors: ['#ffc0cb', '#ff1493', '#ff69b4']
          }));
      }
    }, 250);
    
    // Shoot some immediate massive bursts
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff7eb3', '#ff758c', '#ffffff']
    });

    // Navigate to success screen after a short delay
    setTimeout(() => {
        nextScreen(5);
    }, 1200);
}

// Simple floating particles effect
function createParticle() {
    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) return;
    
    const particle = document.createElement('div');
    
    // Random styling
    const size = Math.random() * 5 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = 'rgba(255, 117, 140, 0.5)';
    particle.style.position = 'absolute';
    particle.style.borderRadius = '50%';
    particle.style.left = `${Math.random() * 100}vw`;
    particle.style.top = `${window.innerHeight + 10}px`;
    particle.style.transition = `top ${Math.random() * 5 + 5}s linear, opacity ${Math.random() * 2 + 1}s ease-in-out`;
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    particle.style.boxShadow = '0 0 10px rgba(255, 117, 140, 0.8)';
    
    particlesContainer.appendChild(particle);
    
    // Animate upward
    setTimeout(() => {
        particle.style.top = '-10px';
    }, 100);
    
    // Remove after animation completes
    setTimeout(() => {
        particle.remove();
    }, 10000);
}

// Create particles periodically
setInterval(createParticle, 300);
