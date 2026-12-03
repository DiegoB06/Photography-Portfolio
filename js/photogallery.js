
// Interactive Photo Gallery
const cards = document.querySelectorAll('.card-grid > div');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxCounter = document.getElementById('lightbox-counter');
const closeBtn = document.getElementById('lightbox-close');
const prevBtn = document.getElementById('lightbox-prev');
const nextBtn = document.getElementById('lightbox-next');

let currentIndex = 0;

// Build gallery data directly from your HTML cards
const galleryItems = Array.from(cards).map(card => {
  const img = card.querySelector('img');
  const title = card.querySelector('h3');
  return {
    src: img.getAttribute('src'),
    alt: img.getAttribute('alt') || '',
    title: title ? title.textContent : ''
  };
});

function showPhoto(index) {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.alt;
  lightboxCaption.textContent = item.title;
  lightboxCounter.textContent = `${currentIndex + 1} of ${galleryItems.length}`;
}

function openLightbox(index) {
  showPhoto(index);
  lightbox.classList.add('active');
}

function closeLightbox() {
  lightbox.classList.remove('active');
}

// Open lightbox when clicking any card
cards.forEach((card, index) => {
  card.addEventListener('click', () => openLightbox(index));
});

// Navigation controls
closeBtn.addEventListener('click', closeLightbox);
prevBtn.addEventListener('click', () => showPhoto(currentIndex - 1));
nextBtn.addEventListener('click', () => showPhoto(currentIndex + 1));

// Close when clicking outside the image
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// Keyboard support (Escape, Left Arrow, Right Arrow)
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPhoto(currentIndex - 1);
  if (e.key === 'ArrowRight') showPhoto(currentIndex + 1);
});
