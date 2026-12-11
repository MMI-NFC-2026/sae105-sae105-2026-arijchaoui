const courseCardLists = document.querySelectorAll(
  '#contenu > section[aria-labelledby="titre-cours"] > ul:not(#liste-cours), #liste-cours'
);

courseCardLists.forEach((list, index) => {
  const controls = document.createElement('div');
  const previousButton = document.createElement('button');
  const nextButton = document.createElement('button');
  const listId = list.id || `carrousel-cours-${index + 1}`;

  list.id = listId;
  list.classList.add('course-carousel-list');
  list.setAttribute('aria-label', listId === 'liste-cours' ? 'Tous les cours' : 'Cours à la une');
  list.setAttribute('aria-roledescription', 'carrousel');

  controls.className = 'course-carousel-controls';
  previousButton.type = 'button';
  previousButton.setAttribute('aria-label', 'Afficher les cartes précédentes');
  previousButton.setAttribute('aria-controls', listId);
  previousButton.textContent = '‹';
  nextButton.type = 'button';
  nextButton.setAttribute('aria-label', 'Afficher les cartes suivantes');
  nextButton.setAttribute('aria-controls', listId);
  nextButton.textContent = '›';
  controls.append(previousButton, nextButton);
  list.before(controls);

  const updateControls = () => {
    const maxScroll = list.scrollWidth - list.clientWidth;
    previousButton.disabled = list.scrollLeft <= 1;
    nextButton.disabled = maxScroll <= 1 || list.scrollLeft >= maxScroll - 1;
  };

  const scrollCarousel = (direction) => {
    const firstVisibleCard = Array.from(list.children).find((card) => !card.hidden);
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const scrollDistance = firstVisibleCard
      ? firstVisibleCard.getBoundingClientRect().width + gap
      : list.clientWidth;

    list.scrollBy({
      left: direction * scrollDistance,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    });
  };

  previousButton.addEventListener('click', () => scrollCarousel(-1));
  nextButton.addEventListener('click', () => scrollCarousel(1));
  list.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', updateControls);
  updateControls();
});

const contentImages = Array.from(
  document.querySelectorAll('#contenu img[alt]:not([alt=""])')
);

if (contentImages.length > 0) {
  const lightbox = document.createElement('dialog');
  const enlargedImage = document.createElement('img');
  const closeButton = document.createElement('button');
  const previousButton = document.createElement('button');
  const nextButton = document.createElement('button');
  const imageCounter = document.createElement('p');
  let currentIndex = 0;

  lightbox.className = 'lightbox';
  lightbox.setAttribute('aria-label', 'Image agrandie');
  closeButton.type = 'button';
  closeButton.className = 'lightbox-close';
  closeButton.setAttribute('aria-label', 'Fermer l’image agrandie');
  closeButton.textContent = '×';
  previousButton.type = 'button';
  previousButton.className = 'lightbox-previous';
  previousButton.setAttribute('aria-label', 'Image précédente');
  previousButton.textContent = '‹';
  nextButton.type = 'button';
  nextButton.className = 'lightbox-next';
  nextButton.setAttribute('aria-label', 'Image suivante');
  nextButton.textContent = '›';
  imageCounter.className = 'lightbox-counter';
  imageCounter.setAttribute('aria-live', 'polite');
  previousButton.hidden = contentImages.length < 2;
  nextButton.hidden = contentImages.length < 2;
  lightbox.append(closeButton, imageCounter, previousButton, enlargedImage, nextButton);
  document.body.append(lightbox);

  const showCurrentImage = () => {
    const image = contentImages[currentIndex];
    enlargedImage.src = image.currentSrc || image.src;
    enlargedImage.alt = image.alt;
    imageCounter.textContent = `${currentIndex + 1} / ${contentImages.length}`;
  };

  const openLightbox = (image) => {
    currentIndex = contentImages.indexOf(image);
    showCurrentImage();
    lightbox.showModal();
    closeButton.focus();
  };

  const navigateImages = (direction) => {
    currentIndex = (currentIndex + direction + contentImages.length) % contentImages.length;
    showCurrentImage();
  };

  contentImages.forEach((image) => {
    image.classList.add('zoomable');
    if (!image.closest('a')) {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Agrandir l’image : ${image.alt}`);

      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(image);
        }
      });
    }

    image.addEventListener('click', (event) => {
      event.preventDefault();
      openLightbox(image);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (lightbox.open && event.key === 'ArrowLeft') {
      event.preventDefault();
      navigateImages(-1);
      return;
    }

    if (lightbox.open && event.key === 'ArrowRight') {
      event.preventDefault();
      navigateImages(1);
      return;
    }
  });

  closeButton.addEventListener('click', () => lightbox.close());
  previousButton.addEventListener('click', () => navigateImages(-1));
  nextButton.addEventListener('click', () => navigateImages(1));
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
}
