const dialog = document.querySelector('.portrait-lightbox');
if (dialog) {
  const image = dialog.querySelector('.portrait-lightbox-image');
  const personLabel = dialog.querySelector('.portrait-lightbox-person');
  const countLabel = dialog.querySelector('.portrait-lightbox-count');
  const closeButton = dialog.querySelector('.portrait-lightbox-close');
  const previousButton = dialog.querySelector('.portrait-lightbox-prev');
  const nextButton = dialog.querySelector('.portrait-lightbox-next');
  const frame = dialog.querySelector('.portrait-lightbox-frame');
  let photos = [];
  let galleryName = '';
  let currentIndex = 0;
  let touchStartX = null;

  const preload = (index) => {
    if (!photos.length) return;
    const next = new Image();
    next.src = photos[(index + photos.length) % photos.length].src;
  };

  const showPhoto = (index) => {
    if (!photos.length) return;
    currentIndex = (index + photos.length) % photos.length;
    const photo = photos[currentIndex];
    image.src = photo.src;
    image.alt = photo.alt || `${galleryName} editorial portrait ${currentIndex + 1}`;
    personLabel.textContent = galleryName;
    countLabel.textContent = `${currentIndex + 1} / ${photos.length}`;
    preload(currentIndex + 1);
  };

  document.querySelectorAll('.portrait-gallery-trigger:not(:disabled)').forEach((button) => {
    button.addEventListener('click', () => {
      const gallery = button.closest('.portrait-gallery');
      const content = gallery?.querySelector('.portrait-gallery-content');
      const name = gallery?.querySelector('.portrait-name');
      if (!content || !name) return;
      photos = [...content.querySelectorAll('.portrait-photo-grid img')].map((photo) => ({
        src: photo.getAttribute('src'),
        alt: photo.getAttribute('alt') || ''
      }));
      if (!photos.length) return;
      galleryName = name.textContent.trim();
      showPhoto(0);
      dialog.showModal();
    });
  });

  previousButton.addEventListener('click', () => showPhoto(currentIndex - 1));
  nextButton.addEventListener('click', () => showPhoto(currentIndex + 1));
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showPhoto(currentIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + 1);
    }
  });
  frame.addEventListener('pointerdown', (event) => {
    if (event.pointerType === 'touch') touchStartX = event.clientX;
  });
  frame.addEventListener('pointerup', (event) => {
    if (touchStartX === null) return;
    const difference = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(difference) > 55) showPhoto(currentIndex + (difference < 0 ? 1 : -1));
  });
}
