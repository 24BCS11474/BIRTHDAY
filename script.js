document.addEventListener('DOMContentLoaded', () => {
  const startBtn = document.getElementById('startBtn');
  const nextBtn = document.getElementById('nextBtn');
  const page1 = document.getElementById('page-1');
  const page2 = document.getElementById('page-2');
  const page3 = document.getElementById('page-3');
  const cakeCard = document.getElementById('cakeCard');
  const audioControls = document.querySelectorAll('.audio-control');
  const bgAudio = document.getElementById('bgAudio');
  const confettiContainer = document.getElementById('confetti');

  const pages = [page1, page2, page3];

  function showPage(target) {
    pages.forEach(page => {
      page.classList.toggle('active', page === target);
    });
  }

  function transitionTo(target) {
    document.body.classList.add('fade-out');
    setTimeout(() => {
      showPage(target);
      document.body.classList.remove('fade-out');
    }, 500);
  }

  if (startBtn) startBtn.addEventListener('click', () => transitionTo(page2));
  if (nextBtn) nextBtn.addEventListener('click', () => transitionTo(page3));

  audioControls.forEach(button => {
    button.addEventListener('click', () => {
      if (!bgAudio) return;
      if (bgAudio.paused) {
        bgAudio.play().catch(() => {});
        audioControls.forEach(btn => btn.textContent = 'Pause Music ✨');
      } else {
        bgAudio.pause();
        audioControls.forEach(btn => btn.textContent = 'Play Music ♪');
      }
    });
  });

  if (bgAudio) {
    bgAudio.addEventListener('play', () => {
      audioControls.forEach(btn => btn.textContent = 'Pause Music ✨');
    });

    bgAudio.addEventListener('pause', () => {
      audioControls.forEach(btn => btn.textContent = 'Play Music ♪');
    });
  }

  function createFloatingHearts() {
    const container = document.querySelector('.heart-background');
    if (!container) return;
    for (let i = 0; i < 18; i++) {
      const heart = document.createElement('span');
      const size = Math.random() * 18 + 18;
      heart.style.width = `${size}px`;
      heart.style.height = `${size}px`;
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.top = `${Math.random() * 110 + 10}%`;
      heart.style.animation = `floatHeart ${Math.random() * 8 + 10}s ease-in infinite`;
      heart.style.animationDelay = `${-Math.random() * 12}s`;
      heart.style.opacity = (Math.random() * 0.4 + 0.5).toString();
      container.appendChild(heart);
    }
  }

  function createConfetti() {
    if (!confettiContainer) return;
    const count = 100;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      particle.className = 'confetti-piece';
      const size = Math.random() * 8 + 6;
      particle.style.width = `${size}px`;
      particle.style.height = `${size * 0.4}px`;
      particle.style.background = ['#ffedf5', '#ff7eb1', '#ff5fde', '#ff3b8f', '#ffe3f2'][Math.floor(Math.random() * 5)];
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 20}%`;
      particle.style.opacity = Math.random() * 0.9 + 0.3;
      particle.style.transform = `rotate(${Math.random() * 360}deg)`;
      confettiContainer.appendChild(particle);
    }
  }

  function clearConfetti() {
    if (confettiContainer) confettiContainer.innerHTML = '';
  }

  function celebrateCake() {
    if (!cakeCard || cakeCard.classList.contains('celebrated')) return;
    cakeCard.classList.add('celebrated');
    createConfetti();
    setTimeout(clearConfetti, 5200);
    const message = cakeCard.querySelector('.cake-message');
    if (message) message.textContent = 'Make a Wish 🎂❤️';
    cakeCard.classList.add('cutting');
    setTimeout(() => cakeCard.classList.remove('cutting'), 1600);
  }

  if (cakeCard) cakeCard.addEventListener('click', celebrateCake);

  createFloatingHearts();

  setTimeout(() => {
    if (bgAudio && bgAudio.paused) {
      audioControls.forEach(btn => btn.textContent = 'Play Music ♪');
    }
  }, 250);
});
