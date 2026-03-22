// DOM Elements
const landingRoot = document.getElementById('landingRoot');
const mainWebsite = document.getElementById('mainWebsite');
const enterBtn = document.getElementById('enterShowBtn');
const ghostTrigger = document.getElementById('ghostSecretTrigger');
const sparkleTrigger = document.getElementById('secretSparkleTrigger');
const secretOverlay = document.getElementById('secretOverlay');
const closeSecretBtn = document.getElementById('closeSecretBtn');
const accessGrantedBtn = document.getElementById('accessGrantedBtn');
const constructionOverlay = document.getElementById('constructionOverlay');
const closeConstructionBtn = document.getElementById('closeConstructionBtn');

// Show secret overlay function
function showSecret() {
  secretOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Hide secret overlay function
function hideSecret() {
  secretOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// Show construction overlay (instead of external link)
function showConstruction() {
  secretOverlay.classList.add('hidden');
  constructionOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Hide construction overlay
function hideConstruction() {
  constructionOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// Show main website content
function showMainContent() {
  landingRoot.classList.add('hidden');
  mainWebsite.classList.remove('hidden');
  document.body.style.overflow = 'auto';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event Listeners
if (enterBtn) {
  enterBtn.addEventListener('click', showMainContent);
}

if (ghostTrigger) {
  ghostTrigger.addEventListener('click', showSecret);
}

if (sparkleTrigger) {
  sparkleTrigger.addEventListener('click', showSecret);
}

if (closeSecretBtn) {
  closeSecretBtn.addEventListener('click', hideSecret);
}

if (accessGrantedBtn) {
  accessGrantedBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showConstruction();
  });
}

if (closeConstructionBtn) {
  closeConstructionBtn.addEventListener('click', hideConstruction);
}

// Close overlays with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (constructionOverlay && !constructionOverlay.classList.contains('hidden')) {
      hideConstruction();
    } else if (secretOverlay && !secretOverlay.classList.contains('hidden')) {
      hideSecret();
    }
  }
});

// Smooth scroll for navigation links
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});